#!/usr/bin/env node
/**
 * Prova de que scripts/imagens.mjs entrega public/ dentro do img.peso e com
 * logo dimensionada, no pior caso que a Fábrica já viu: fotos com muito
 * detalhe (ruído) em 6 apoios, logo SVG só com `width="100%"`, ícone vindo de
 * um print grande e webp antigo de apoio que o conteudo.json não declara.
 *
 * Segundo caso (F22): sem foto do cliente, o retrato sai num fundo escuro
 * liso (nem degradê colorido nem foto de banco) e o og.jpg sai do hero.
 *
 * Terceiro caso (F24): na página escura o retrato vazio é um tom um pouco
 * mais claro que o fundo da seção (+0,06 a +0,08 de L no OKLab, mesmo matiz)
 * e tem borda clara fina; com o imagens.mjs da F22 ele saía #121212,
 * mais escuro que o fundo #171717 do cartão (lia como área vazia).
 *
 * Roda num diretório temporário (não toca o public/ do repo).
 * Uso: node scripts/provar-imagens.mjs [caminho/do/imagens.mjs]
 */
import { execFileSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp from "sharp";

const raiz = resolve(import.meta.dirname, "..");
const script = resolve(process.argv[2] ?? join(raiz, "scripts", "imagens.mjs"));
const dir = mkdtempSync(join(tmpdir(), "provar-imagens-"));
const KB = 1024;

try {
  mkdirSync(join(dir, "scripts"), { recursive: true });
  mkdirSync(join(dir, "src", "app"), { recursive: true });
  mkdirSync(join(dir, "public", "img"), { recursive: true });
  mkdirSync(join(dir, "imagens-origem"), { recursive: true });
  cpSync(script, join(dir, "scripts", "imagens.mjs"));
  symlinkSync(join(raiz, "node_modules"), join(dir, "node_modules"));

  const conteudo = JSON.parse(readFileSync(join(raiz, "conteudo.json"), "utf8"));
  const apoio = (n) => ({
    base: `/img/apoio-${n}`,
    larguras: [800, 1280, 1920],
    maior: 1920,
    altura: 1280,
    alt: "apoio",
  });
  conteudo.imagens = {
    ...conteudo.imagens,
    hero: {
      base: "/img/hero",
      larguras: [800, 1280, 1920],
      maior: 1920,
      altura: 1080,
      alt: "hero",
    },
    retrato: {
      base: "/img/retrato",
      larguras: [800, 1200],
      maior: 1200,
      altura: 1500,
      alt: "retrato",
    },
    apoio: [1, 2, 3, 4, 5, 6].map(apoio),
  };
  writeFileSync(join(dir, "conteudo.json"), JSON.stringify(conteudo));

  // ruído colorido: o pior caso de compressão (fachada, estante, grão de foto)
  const ruido = (w, h) => {
    const px = Buffer.alloc(w * h * 3);
    for (let i = 0; i < px.length; i++) px[i] = (Math.random() * 256) | 0;
    return sharp(px, { raw: { width: w, height: h, channels: 3 } });
  };
  for (const nome of [
    "hero",
    "retrato",
    "apoio-1",
    "apoio-2",
    "apoio-3",
    "apoio-4",
    "apoio-5",
    "apoio-6",
  ]) {
    await ruido(2400, 2400)
      .jpeg({ quality: 95 })
      .toFile(join(dir, "imagens-origem", `${nome}.jpg`));
  }
  await ruido(1080, 1080)
    .png()
    .toFile(join(dir, "imagens-origem", "icone.png"));
  writeFileSync(
    join(dir, "imagens-origem", "logo.svg"),
    '<svg xmlns="http://www.w3.org/2000/svg" width="100%"><rect x="0" y="0" width="400" height="120" fill="#1d2b44"/><text x="20" y="80" font-size="60" fill="#c8a858">Logo</text></svg>',
  );
  // webp de um job anterior com 8 apoios: o conteudo.json atual declara 6
  writeFileSync(join(dir, "public", "img", "apoio-8.webp"), Buffer.alloc(180 * KB, 1));
  writeFileSync(join(dir, "public", "img", "apoio-8-800.webp"), Buffer.alloc(90 * KB, 1));

  execFileSync("node", [join(dir, "scripts", "imagens.mjs")], { cwd: dir, stdio: "inherit" });

  const imagens = [];
  const varrer = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) varrer(p);
      else if (/\.(png|jpe?g|webp|avif|gif|svg)$/i.test(e.name))
        imagens.push({ rel: p.slice(dir.length + 1), bytes: statSync(p).size });
    }
  };
  varrer(join(dir, "public"));
  const falhas = [];
  for (const i of imagens) {
    if (!i.rel.endsWith(".svg") && i.bytes > 200 * KB)
      falhas.push(`${i.rel}: ${Math.round(i.bytes / KB)} KB > 200 KB`);
    if (/hero/.test(i.rel) && i.bytes > 150 * KB)
      falhas.push(`${i.rel}: ${Math.round(i.bytes / KB)} KB > 150 KB (hero)`);
  }
  const total = imagens.reduce((a, i) => a + i.bytes, 0);
  if (total > 1.5 * 1024 * KB) falhas.push(`total ${(total / KB / 1024).toFixed(2)} MB > 1,5 MB`);
  if (existsSync(join(dir, "public", "img", "apoio-8.webp")))
    falhas.push("apoio-8.webp não declarado continua em public/");
  const resumo = JSON.parse(readFileSync(join(dir, ".lpflow", "cache", "imagens.json"), "utf8"));
  if (!resumo.logo?.largura || !resumo.logo?.altura)
    falhas.push(`logo sem dimensão: ${JSON.stringify(resumo.logo)}`);

  console.log(
    `\npublic/: ${imagens.length} imagens, ${(total / KB / 1024).toFixed(2)} MB; logo ${resumo.logo?.src} ${resumo.logo?.largura}x${resumo.logo?.altura}`,
  );
  if (falhas.length) {
    console.error(`provar-imagens: FALHOU\n  ${falhas.join("\n  ")}`);
    process.exitCode = 1;
  } else console.log("provar-imagens: ok");
} finally {
  rmSync(dir, { recursive: true, force: true });
}

/* ---- F22: sem foto do cliente --------------------------------------------- */
const dir2 = mkdtempSync(join(tmpdir(), "provar-imagens-sem-foto-"));
try {
  for (const p of ["scripts", "src/app", "public/img", "imagens-origem"])
    mkdirSync(join(dir2, p), { recursive: true });
  cpSync(script, join(dir2, "scripts", "imagens.mjs"));
  symlinkSync(join(raiz, "node_modules"), join(dir2, "node_modules"));
  const conteudo = JSON.parse(readFileSync(join(raiz, "conteudo.json"), "utf8"));
  conteudo.tema = { id: "marfim", paleta: { ...(conteudo.tema?.paleta ?? {}), escura: "#14213d" } };
  writeFileSync(join(dir2, "conteudo.json"), JSON.stringify(conteudo));
  // hero com cor viva: o og.jpg tem de sair dele, não do retrato vazio
  await sharp({ create: { width: 2400, height: 1400, channels: 3, background: "#d08a2a" } })
    .jpeg()
    .toFile(join(dir2, "imagens-origem", "hero.jpg"));
  execFileSync("node", [join(dir2, "scripts", "imagens.mjs")], { cwd: dir2, stdio: "ignore" });

  const falhas = [];
  const base = conteudo.imagens.retrato.base;
  const retrato = await sharp(join(dir2, "public", `${base}.webp`)).stats();
  const media = retrato.channels.slice(0, 3).map((c) => Math.round(c.mean));
  const desvio = Math.max(...retrato.channels.slice(0, 3).map((c) => c.stdev));
  if (desvio > 3) falhas.push(`retrato sem foto não é liso (desvio ${desvio.toFixed(1)})`);
  if (
    Math.abs(media[0] - 0x14) > 6 ||
    Math.abs(media[1] - 0x21) > 6 ||
    Math.abs(media[2] - 0x3d) > 6
  )
    falhas.push(`retrato sem foto não usa a faixa escura #14213d (média rgb ${media.join(",")})`);
  const og = await sharp(join(dir2, "public", "og.jpg")).stats();
  // hero #d08a2a: o og tem de ter essa cor (o degradê marfim ou o bloco escuro não têm)
  const ogMedia = og.channels.slice(0, 3).map((c) => c.mean);
  if (
    Math.abs(ogMedia[0] - 0xd0) > 12 ||
    Math.abs(ogMedia[1] - 0x8a) > 12 ||
    Math.abs(ogMedia[2] - 0x2a) > 12
  )
    falhas.push(
      `og.jpg não saiu do hero (média rgb ${ogMedia.map((x) => x.toFixed(0)).join(",")})`,
    );
  // faixa escura clara demais: cai no quase preto
  conteudo.tema.paleta.escura = "#6b7a8f";
  writeFileSync(join(dir2, "conteudo.json"), JSON.stringify(conteudo));
  execFileSync("node", [join(dir2, "scripts", "imagens.mjs")], { cwd: dir2, stdio: "ignore" });
  const quase = await sharp(join(dir2, "public", `${base}.webp`)).stats();
  if (quase.channels.slice(0, 3).some((c) => c.mean > 30))
    falhas.push(
      `com faixa escura clara, o retrato vazio devia ser quase preto (média ${quase.channels[0].mean.toFixed(0)})`,
    );
  if (falhas.length) {
    console.error(`provar-imagens (sem foto): FALHOU\n  ${falhas.join("\n  ")}`);
    process.exitCode = 1;
  } else console.log(`provar-imagens (sem foto): ok (retrato ${media.join(",")}, og do hero)`);
} finally {
  rmSync(dir2, { recursive: true, force: true });
}

/* ---- F24: retrato vazio na página escura ---------------------------------- */
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
function oklab([r8, g8, b8]) {
  const [r, g, b] = [r8, g8, b8].map((v) => lin(v / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
const rgbDeHex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const dir3 = mkdtempSync(join(tmpdir(), "provar-imagens-escuro-"));
try {
  for (const p of ["scripts", "src/app", "public/img", "imagens-origem"])
    mkdirSync(join(dir3, p), { recursive: true });
  cpSync(script, join(dir3, "scripts", "imagens.mjs"));
  symlinkSync(join(raiz, "node_modules"), join(dir3, "node_modules"));
  const conteudo = JSON.parse(readFileSync(join(raiz, "conteudo.json"), "utf8"));
  const base = conteudo.imagens.retrato.base;
  const falhas = [];
  // [modelo, paleta, fundo da seção do retrato medido no navegador (noturno)]
  const casos = [
    ["base", undefined, "#070707"],
    ["natashadiamantina", undefined, "#171717"],
    ["bezemarinho", { accent: "#6a1d2e", apoio: "#6a1d2e", escura: "#3b020c" }, "#220105"],
  ];
  const resumo = [];
  for (const [modelo, paleta, fundo] of casos) {
    conteudo.modelo = modelo;
    conteudo.tema = { id: "noturno", ...(paleta ? { paleta } : {}) };
    writeFileSync(join(dir3, "conteudo.json"), JSON.stringify(conteudo));
    execFileSync("node", [join(dir3, "scripts", "imagens.mjs")], { cwd: dir3, stdio: "ignore" });
    // lê do buffer: o cache de arquivo do libvips devolveria o webp do caso anterior
    const { data, info } = await sharp(readFileSync(join(dir3, "public", `${base}.webp`)))
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const px = (x, y) => [0, 1, 2].map((k) => data[(y * info.width + x) * 3 + k]);
    const centro = oklab(px(info.width >> 1, info.height >> 1));
    const borda = oklab(px(1, info.height >> 1));
    const dl = centro[0] - oklab(rgbDeHex(fundo))[0];
    if (dl < 0.055 || dl > 0.085)
      falhas.push(
        `${modelo}: o bloco devia ficar 0,06–0,08 de L acima do fundo ${fundo} (ficou ${dl.toFixed(3)})`,
      );
    if (borda[0] < centro[0] + 0.05)
      falhas.push(
        `${modelo}: sem borda clara (L borda ${borda[0].toFixed(3)}, bloco ${centro[0].toFixed(3)})`,
      );
    // bezemarinho com marca: o fundo é vinho, o bloco segue o matiz do fundo
    if (paleta && !(centro[1] > 0.015))
      falhas.push(`${modelo}: o bloco perdeu o matiz vinho do fundo (a ${centro[1].toFixed(3)})`);
    // borda de 2 px também no 800 (gerada na largura, não redimensionada)
    const p800 = await sharp(readFileSync(join(dir3, "public", `${base}-800.webp`)))
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const px8 = (x) =>
      [0, 1, 2].map((k) => p800.data[((p800.info.height >> 1) * p800.info.width + x) * 3 + k]);
    if (!(oklab(px8(1))[0] > oklab(px8(p800.info.width >> 1))[0] + 0.05))
      falhas.push(`${modelo}: no retrato-800 a borda não tem 2 px nítidos`);
    resumo.push(`${modelo} ΔL ${dl.toFixed(3)}`);
  }
  if (falhas.length) {
    console.error(`provar-imagens (página escura): FALHOU\n  ${falhas.join("\n  ")}`);
    process.exitCode = 1;
  } else console.log(`provar-imagens (página escura): ok (${resumo.join(", ")}, com borda)`);
} finally {
  rmSync(dir3, { recursive: true, force: true });
}
