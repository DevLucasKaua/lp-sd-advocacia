#!/usr/bin/env node
/**
 * Demo pública de um tema do template, para validação visual.
 *
 * Monta conteudo.json a partir de conteudo.exemplo.json com o tema pedido,
 * copia originais de imagem de uma pasta (hero, apoio-1..3, retrato, logo),
 * gera os webp, builda e publica na Vercel como lp-template-<tema>. Ao final
 * devolve conteudo.json, public/ e src/app/icon.png ao estado do git: nada da
 * demo é commitado.
 *
 * Uso: node scripts/demo.mjs [--modelo <id>] --tema editorial|noturno|marfim --imagens <pasta>
 *        [--conteudo <arquivo.json>] [--scope <time-vercel>] [--global-config <pasta>] [--sem-deploy]
 * Com --modelo, o projeto vira lp-template-<modelo>; sem, lp-template-<tema>.
 *
 * --conteudo troca a base (padrão conteudo.exemplo.json) por outro exemplo,
 *   como docs/exemplos/consultivo.json, para a demo mostrar o caso de uso do
 *   modelo. modelo, tema e site são sempre os da demo.
 * --scope (ou LP_VERCEL_SCOPE) é o time da Vercel; padrão
 *   devlucaskauas-projects, a conta das demos.
 * --global-config (ou VERCEL_GLOBAL_CONFIG) é a pasta de config do CLI com o
 *   login dessa conta; padrão ~/.vercel-devlucaskaua quando existe. Vale para
 *   todas as chamadas do CLI e para a desconexão do GitHub, que usa o token
 *   dessa mesma pasta.
 */
import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const raiz = resolve(import.meta.dirname, "..");
const argv = process.argv.slice(2);
const opt = (nome) => (argv.includes(nome) ? argv[argv.indexOf(nome) + 1] : null);
const tema = opt("--tema");
const modelo = opt("--modelo") ?? "base";
const pastaImagens = opt("--imagens");
const scope = opt("--scope") ?? process.env.LP_VERCEL_SCOPE ?? "devlucaskauas-projects";
const configPadrao = join(homedir(), ".vercel-devlucaskaua");
const globalConfig =
  opt("--global-config") ??
  process.env.VERCEL_GLOBAL_CONFIG ??
  (existsSync(configPadrao) ? configPadrao : null);
const arquivoConteudo = resolve(raiz, opt("--conteudo") ?? "conteudo.exemplo.json");
const semDeploy = argv.includes("--sem-deploy"); // só gera e builda; deixa os arquivos para inspeção
if (!["editorial", "noturno", "marfim"].includes(tema ?? "")) {
  console.error(
    "uso: node scripts/demo.mjs [--modelo <id>] --tema editorial|noturno|marfim --imagens <pasta> [--conteudo <json>] [--scope <time>] [--global-config <pasta>]",
  );
  process.exit(1);
}
if (!existsSync(arquivoConteudo)) {
  console.error(`[demo] conteúdo não encontrado: ${arquivoConteudo}`);
  process.exit(1);
}

/** Token do CLI da mesma conta das chamadas do `vercel` (global config ou o padrão). */
function tokenDoCli() {
  const candidatos = globalConfig
    ? [join(globalConfig, "auth.json")]
    : [
        join(homedir(), ".local/share/com.vercel.cli/auth.json"),
        join(homedir(), ".config/com.vercel.cli/auth.json"),
      ];
  const auth = candidatos.find((c) => existsSync(c));
  return auth ? JSON.parse(readFileSync(auth, "utf8")).token : null;
}

/** Chama a API da Vercel com o token do CLI no time do projeto linkado. */
async function apiVercel(caminho, metodo, corpo) {
  const token = tokenDoCli();
  const org = existsSync(join(raiz, ".vercel", "project.json"))
    ? JSON.parse(readFileSync(join(raiz, ".vercel", "project.json"), "utf8")).orgId
    : null;
  if (!token || !org) return { ok: false, motivo: "sem token do CLI ou sem .vercel/project.json" };
  const r = await fetch(`https://api.vercel.com${caminho}?teamId=${org}`, {
    method: metodo,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: corpo ? JSON.stringify(corpo) : undefined,
  }).catch((e) => ({ ok: false, status: String(e) }));
  return { ok: r.ok, motivo: `HTTP ${r.status}` };
}

async function desconectarGit(projeto) {
  const r = await apiVercel(`/v9/projects/${projeto}/link`, "DELETE");
  // 404 = já estava desconectado
  if (r.ok || r.motivo === "HTTP 404")
    console.log(`[demo] projeto ${projeto} sem ligação com o GitHub`);
  else
    console.warn(
      `[demo] AVISO: não desconectei ${projeto} do GitHub (${r.motivo}); um push na main redeploya o template por cima da demo`,
    );
}

/** O link cria o projeto com o Node da máquina (26.x), que a Vercel recusa no deploy. */
async function fixarNode(projeto) {
  const r = await apiVercel(`/v9/projects/${projeto}`, "PATCH", { nodeVersion: "24.x" });
  if (!r.ok) console.warn(`[demo] AVISO: não fixei o Node 24.x em ${projeto} (${r.motivo})`);
}

const slug = modelo === "base" ? `lp-template-${tema}` : `lp-template-${modelo}`;
const run = (cmd, args, extra = {}) =>
  execFileSync(cmd, args, { cwd: raiz, stdio: "inherit", ...extra });
const restaurar = () => {
  run("git", [
    "checkout",
    "-q",
    "--",
    "conteudo.json",
    "public",
    "src/app/icon.png",
    "src/modelos/atual.ts",
  ]);
  run("git", ["clean", "-qf", "--", "public/img"]); // logo.png gerado do original não é do template
  rmSync(join(raiz, "imagens-origem"), { recursive: true, force: true });
};

try {
  /* 1. conteúdo do exemplo com o tema pedido */
  const conteudo = JSON.parse(readFileSync(arquivoConteudo, "utf8"));
  conteudo.modelo = modelo;
  conteudo.tema = { ...conteudo.tema, id: tema };
  conteudo.site = { url: `https://${slug}.vercel.app`, slug };
  conteudo.imagens.retrato.alt = `${conteudo.escritorio.advogado.nome} em seu escritório`;
  delete conteudo.imagens.logo;
  writeFileSync(join(raiz, "conteudo.json"), JSON.stringify(conteudo, null, 2) + "\n");

  /* 2. originais de imagem */
  const origem = join(raiz, "imagens-origem");
  rmSync(origem, { recursive: true, force: true });
  mkdirSync(origem, { recursive: true });
  if (pastaImagens) {
    for (const f of readdirSync(pastaImagens)) {
      if (/^(hero|apoio-[123]|retrato|logo)\.(jpe?g|png|webp|svg)$/i.test(f))
        copyFileSync(join(pastaImagens, f), join(origem, f));
    }
  }
  console.log(
    `[demo ${tema}] originais: ${readdirSync(origem).join(", ") || "nenhum (placeholders)"}`,
  );
  run("npm", ["run", "-s", "imagens"]);

  /* 3. logo detectado pelo imagens.mjs entra no conteúdo (cabeçalho) */
  const cache = join(raiz, ".lpflow", "cache", "imagens.json");
  if (existsSync(cache)) {
    const { logo } = JSON.parse(readFileSync(cache, "utf8"));
    if (logo) {
      conteudo.imagens.logo = logo;
      writeFileSync(join(raiz, "conteudo.json"), JSON.stringify(conteudo, null, 2) + "\n");
    }
  }
  run("npm", ["run", "-s", "validar"]);

  /* 4. build e publicação */
  rmSync(join(raiz, ".next"), { recursive: true, force: true });
  rmSync(join(raiz, ".vercel", "output"), { recursive: true, force: true });
  if (semDeploy) {
    run("npm", ["run", "-s", "build"]);
    console.log(`\n[demo ${tema}] build em out/ (sem deploy, arquivos mantidos)`);
    process.exit(0);
  }
  const escopo = ["--scope", scope, ...(globalConfig ? ["--global-config", globalConfig] : [])];
  console.log(`[demo] conta: ${scope}${globalConfig ? ` (config ${globalConfig})` : ""}`);
  // .vercel/ de uma demo anterior faz o `link --yes` manter o projeto antigo:
  // as três demos foram parar no mesmo projeto. Começa sempre do zero.
  rmSync(join(raiz, ".vercel"), { recursive: true, force: true });
  run("vercel", ["link", "--yes", "--project", slug, ...escopo]);
  // o link conecta o projeto ao repo do GitHub e cada push em main
  // redeployava o template por cima da demo (foi o que trocou as demos por
  // placeholder e por "base"): desconecta pela API com o token do CLI
  await desconectarGit(slug);
  await fixarNode(slug);
  run("vercel", ["build", "--prod", "--yes", ...escopo]);
  run("vercel", ["deploy", "--prebuilt", "--prod", "--yes", ...escopo]);
  const url = `https://${slug}.vercel.app`;
  let ok = false;
  for (let i = 0; i < 10 && !ok; i++) {
    const html = await fetch(`${url}/?v=${Date.now()}`, { cache: "no-store" })
      .then((r) => r.text())
      .catch(() => "");
    ok = html.includes(`data-tema="${tema}"`) && html.includes(`data-modelo="${modelo}"`);
    if (!ok) await new Promise((r) => setTimeout(r, 3000));
  }
  if (!ok) throw new Error(`${url} não está servindo o tema ${tema}`);
  console.log(`\n[demo ${tema}] ${url}`);
} finally {
  restaurar();
}
