#!/usr/bin/env node
/**
 * Prova que o template passa no lp-checklist por conta própria, com o
 * conteúdo de exemplo: copia conteudo.exemplo.json → conteudo.json, gera as
 * imagens, faz o build, inicia o checklist, grava os metadados, atesta os
 * itens humanos em nome do template e roda `verificar`. Sai com o código do
 * gate (0 = 39/39).
 *
 * Uso: node scripts/provar-template.mjs [--modelo <id>] [--tema editorial|noturno|marfim]
 *        [--paleta accent=#hex,apoio=#hex,escura=#hex] [--whatsapp-verde]
 *        [--sem-navegador] [--porta <n>]
 * --paleta simula a paleta da marca que a fábrica grava em tema.paleta
 * --whatsapp-verde liga tema.whatsappVerde (botões de WhatsApp no verde)
 * (para provar que o modelo recolore com outra cor de cliente).
 * --porta (ou LP_PROVAR_PORTA) é a porta do servidor estático das verificações
 * de navegador. Sem ela, o script reserva uma porta livre do sistema em vez da
 * 4321 padrão do lp-checklist: duas provas em paralelo (outra worktree, outro
 * agente) na mesma 4321 já fizeram uma rodada medir a página da outra.
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const raiz = resolve(import.meta.dirname, "..");
const CHECKLIST = resolve(process.env.HOME, ".claude/skills/lp-checklist/scripts/lp-checklist.mjs");
const argv = process.argv.slice(2);
const tema = argv.includes("--tema") ? argv[argv.indexOf("--tema") + 1] : null;
const modelo = argv.includes("--modelo") ? argv[argv.indexOf("--modelo") + 1] : "base";
const semNavegador = argv.includes("--sem-navegador");
const whatsappVerde = argv.includes("--whatsapp-verde");
const paleta = argv.includes("--paleta")
  ? Object.fromEntries(
      argv[argv.indexOf("--paleta") + 1]
        .split(",")
        .map((par) => par.split("=").map((v) => v.trim())),
    )
  : null;

const portaPedida = argv.includes("--porta")
  ? argv[argv.indexOf("--porta") + 1]
  : (process.env.LP_PROVAR_PORTA ?? null);

/** Porta livre que o sistema escolhe (efêmera, não repete entre provas paralelas). */
async function portaLivre() {
  const net = await import("node:net");
  return new Promise((ok, erro) => {
    const s = net.createServer();
    s.once("error", erro);
    s.listen(0, "127.0.0.1", () => {
      const { port } = s.address();
      s.close(() => ok(port));
    });
  });
}
const porta = portaPedida ? String(parseInt(portaPedida, 10)) : String(await portaLivre());

const sh = (cmd, args, opts = {}) =>
  execFileSync(cmd, args, { cwd: raiz, stdio: "inherit", ...opts });
const checklist = (...args) => sh("node", [CHECKLIST, ...args]);

/** Os blocos do template, declarados uma vez e herdados por todo repo gerado:
 *  as seções e o cabeçalho/rodapé do modelo, mais o que é compartilhado. */
const pastaModelo = resolve(raiz, "src", "modelos", modelo);
if (!existsSync(resolve(pastaModelo, "index.tsx"))) {
  console.error(`modelo "${modelo}" não existe em src/modelos/`);
  process.exit(1);
}
const BLOCOS = readdirSync(resolve(pastaModelo, "secoes"))
  .filter((f) => /^[A-Z].*\.tsx$/.test(f))
  .map((f) => f.replace(/\.tsx$/, ""))
  .map((nome) => ({
    nome: `secao ${nome}`,
    path: `src/modelos/${modelo}/secoes/${nome}.tsx`,
    origem: "lp-template",
  }))
  .concat(
    ["Header", "Footer"].map((nome) => ({
      nome,
      path: `src/modelos/${modelo}/${nome}.tsx`,
      origem: "lp-template",
    })),
    ["JsonLd", "SkipLink", "WhatsAppFlutuante"].map((nome) => ({
      nome,
      path: `src/components/${nome}.tsx`,
      origem: "lp-template",
    })),
    ["Botao", "Cartao", "Acordeao", "Contador", "Reveal", "Parallax", "Figura", "FundoImagem"].map(
      (nome) => ({ nome: `ui ${nome}`, path: `src/ui/${nome}.tsx`, origem: "lp-template" }),
    ),
  );

/**
 * Itens de método "atestado", verificados no template com o conteúdo de
 * exemplo. A evidência diz de onde vem a garantia: limites do schema,
 * componentes fixos e tokens medidos. Nos repos gerados o worker herda estas
 * marcas via `init --base`; o que muda por cliente (copy, foto) continua sob
 * os mesmos limites, que é o que mantém a marca válida.
 */
const ATESTADOS = [
  [
    "sem.contraste-aa",
    "Pares de texto medidos nos três temas em src/lib/contraste.ts e scripts/validar-conteudo.ts: hi sobre canvas 14.9:1 (editorial), 15.6:1 (noturno), 15.3:1 (marfim); mid e low acima de 6:1 nas três superfícies; on-accent sobre accent acima de 7:1. Sobre foto, o hero e o destaque usam véu de color-mix ancorado na base (globals.css .veu-hero) e camada dupla em FundoImagem, que garantem o pior pixel independentemente da foto. A paleta do cliente só troca accent, canvas e hi e é recusada abaixo de 4.5:1.",
    "src/lib/contraste.ts:L1,scripts/validar-conteudo.ts:L20,src/app/globals.css:L120,src/ui/FundoImagem.tsx:L30,[U9]",
  ],
  [
    "resp.mobile-first",
    "Cada seção nasce em uma coluna e ganha grade a partir de sm/lg/xl (grid-cols por breakpoint em src/modelos/base/secoes/*). Menu compacto abaixo de lg com dialog, inert e Escape (Header.tsx); CTA flutuante entra depois do hero e sai no rodapé (WhatsAppFlutuante.tsx); hero em 100svh com título em duas linhas de até 26 caracteres, limite imposto pelo schema para caber em 375px. [U9] alvos de 44px em Botao e Header.",
    "[U9],src/modelos/base/Header.tsx:L1,src/components/WhatsAppFlutuante.tsx:L1,src/modelos/base/secoes/Hero.tsx:L1,src/conteudo/schema.ts:L60",
  ],
  [
    "ux.dobra",
    "[U20] Acima da dobra em 375 e 1440: a marca no cabeçalho fixo (Marca.tsx), a proposta em uma frase (h1 de duas linhas + subtítulo de até 180 caracteres) e a ação primária (Botao com origem hero). O hero ocupa 100svh e o conteúdo fica ancorado na base com o véu opaco, sem falso piso: a próxima seção começa logo abaixo, sem faixa vazia.",
    "[U20],src/modelos/base/secoes/Hero.tsx:L17,src/ui/Marca.tsx:L1,src/conteudo/schema.ts:L60",
  ],
  [
    "ux.ponto-focal",
    "[T1] Squint test aplicado seção a seção no conteúdo de exemplo: hero (h1 display), frentes (grade de cartões iguais, um CTA por cartão em link-regua e nenhum botão cheio), números (quatro valores em text-numero), sobre (retrato), destaque (frase única sobre foto), contato (painel de vidro com um botão primário). [U15] só um elemento de destaque máximo por tela: o botão accent aparece uma vez por seção.",
    "[T1],[U15],src/modelos/base/secoes/Frentes.tsx:L1,src/modelos/base/secoes/Destaque.tsx:L1,src/modelos/base/secoes/Contato.tsx:L1",
  ],
  [
    "ux.5s",
    "[T3] Teste dos 5 segundos com o conteúdo de exemplo: do que trata? Direito previdenciário com análise do caso antes do pedido ao INSS (h1 'Seu direito no INSS, analisado antes' + subtítulo). Qual era a ação? Falar no WhatsApp para analisar o caso (botão do hero). A resposta bate com a tese do briefing, e o schema obriga hero.subtitulo e cta.rotulo a dizerem isso em toda página gerada.",
    "[T3],src/modelos/base/secoes/Hero.tsx:L27,conteudo.exemplo.json:L1",
  ],
  [
    "ux.grayscale",
    "[T4] Em escala de cinza o CTA segue o mais forte nos três temas: accent é a cor de maior contraste contra canvas (verde-escuro sobre marfim, prata sobre preto, vinho sobre marfim) e o botão é o único bloco cheio da seção. Estado ativo do menu e foco usam borda e outline, não só cor (aria-current com border-accent, :focus-visible com outline de 2px).",
    "[T4],src/temas/editorial.css:L1,src/temas/noturno.css:L1,src/temas/marfim.css:L1,src/app/globals.css:L96",
  ],
  [
    "ux.nielsen",
    "Heurísticas aplicadas: [U10] Hick, um CTA primário por seção e navegação de 6 itens (schema limita navegacao a 7); visibilidade do estado do sistema, seção ativa destacada no menu por IntersectionObserver e acordeão com aria-expanded; consistência e padrões, todo CTA abre WhatsApp com mensagem por origem (linkWhatsApp em carregar.ts); prevenção de erro, links externos com rel noopener e mailto/wa.me válidos medidos em ux.cta-funciona; flexibilidade, skip-link e navegação por teclado com foco visível.",
    "[U10],src/modelos/base/Header.tsx:L40,src/ui/Acordeao.tsx:L1,src/conteudo/carregar.ts:L20,src/components/SkipLink.tsx:L1",
  ],
  [
    "ux.autonomia-secao",
    "Cada seção se sustenta sozinha: título próprio (TituloSecao) que nomeia o assunto, corpo que não depende da seção anterior e CTA próprio com mensagem de WhatsApp específica da origem, então quem chega por âncora ou rolando rápido entende e age sem voltar. [U10] mantém um CTA por seção.",
    "[U10],src/ui/TituloSecao.tsx:L1,src/conteudo/carregar.ts:L20",
  ],
];

console.log("1/6 conteúdo de exemplo");
const exemplo = JSON.parse(readFileSync(resolve(raiz, "conteudo.exemplo.json"), "utf8"));
if (tema) exemplo.tema.id = tema;
if (paleta) exemplo.tema.paleta = { ...exemplo.tema.paleta, ...paleta };
if (whatsappVerde) exemplo.tema.whatsappVerde = true;
exemplo.modelo = modelo;
writeFileSync(resolve(raiz, "conteudo.json"), JSON.stringify(exemplo, null, 2) + "\n");
sh("node", ["scripts/selecionar-modelo.mjs"]);
sh("npx", ["tsx", "scripts/validar-conteudo.ts"]);

console.log("2/6 imagens");
sh("node", ["scripts/imagens.mjs"]);

console.log("3/6 build");
sh("npm", ["run", "build"]);

console.log("4/6 checklist: init e metadados");
checklist("init", "--force");
checklist(
  "meta",
  "--set",
  `cliente.nome=${exemplo.escritorio.advogado.nome}`,
  "--set",
  `cliente.escritorio=${exemplo.escritorio.nome}`,
  "--set",
  `cliente.oab=OAB/${exemplo.escritorio.advogado.oab.uf} ${exemplo.escritorio.advogado.oab.numero}`,
  "--set",
  `projeto.url.producao=${exemplo.site.url}`,
  "--set",
  'producao.horas={"valor":0.5,"fonte":"prova do template"}',
  "--set",
  "conceito.template=lp-template",
  "--set",
  `vieses=${JSON.stringify(exemplo.vieses)}`,
  "--set",
  `blocos.reutilizados=${JSON.stringify(BLOCOS)}`,
);

console.log("5/6 checklist: itens atestados");
for (const [id, evidencia, refs] of ATESTADOS) {
  checklist("marcar", id, "--por", "template", "--evidencia", evidencia, "--refs", refs);
}
checklist(
  "marcar",
  "entrega.acessos",
  "--por",
  "template",
  "--status",
  "bloqueado-cliente",
  "--justificativa",
  "Template de referência: não há cliente. Nos repos gerados o worker marca este item pelos verdicts dos campos de acesso da task do ClickUp em " +
    new Date().toLocaleDateString("pt-BR") +
    ".",
  "--evidencia",
  "Prova do template, sem cliente real; item herdado é sobrescrito pelo worker a cada repo gerado.",
  "--refs",
  "scripts/provar-template.mjs:L1",
);

console.log(`6/6 checklist: verificar (porta ${porta})`);
try {
  checklist(
    "verificar",
    "--sem-envio",
    "--porta",
    porta,
    ...(semNavegador ? ["--sem-navegador"] : []),
  );
} catch (e) {
  process.exit(e.status ?? 1);
}
copyFileSync(
  resolve(raiz, ".lpflow/checklist.json"),
  resolve(raiz, ".lpflow/checklist.prova.json"),
);
console.log("template aprovado; rode scripts/extrair-base.mjs para atualizar a base herdada");
