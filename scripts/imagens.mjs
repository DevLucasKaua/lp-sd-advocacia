#!/usr/bin/env node
/**
 * Converte os originais de imagens-origem/ (fora de public/, não versionado) para os arquivos que o
 * conteudo.json declara em `imagens`: webp na maior largura (arquivo sem
 * sufixo) e nas larguras menores (`-<largura>.webp`), dentro dos limites do
 * lp-checklist (200 KB por imagem, 150 KB no hero). Também gera icon.png,
 * apple-icon.png e og.jpg a partir do logo ou do retrato; imagens-origem/og.jpg
 * (arte OG pronta) tem prioridade, e marca-icone*.png são copiados para public/img.
 *
 * Uso: node scripts/imagens.mjs [--conteudo conteudo.json]
 *      node scripts/imagens.mjs --so-logo   (só mede tom e cores da logo e
 *      imprime {"logo": {...}} em JSON; a fábrica usa para escolher o tema
 *      antes de gerar as imagens)
 * Sem original para uma imagem declarada, gera um placeholder em degradê com
 * as cores do tema, para o build e a prova nunca dependerem de foto. O
 * retrato sem foto do cliente é a exceção (F22): fundo escuro liso, à espera
 * da foto (nunca foto de banco nem degradê colorido no lugar da pessoa), e o
 * og.jpg sai do hero. Na página escura (F24) o bloco é um tom um pouco mais
 * claro que o fundo da seção, com borda clara fina.
 */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import sharp from "sharp";

const raiz = resolve(import.meta.dirname, "..");
const arg = process.argv.indexOf("--conteudo");
const caminhoConteudo = arg > -1 ? process.argv[arg + 1] : "conteudo.json";
const soLogo = process.argv.includes("--so-logo");
const conteudo = soLogo ? {} : JSON.parse(readFileSync(join(raiz, caminhoConteudo), "utf8"));

const ORIGEM = join(raiz, "imagens-origem");
const PUBLIC = join(raiz, "public");
/* Os tetos do item img.peso do lp-checklist, com o mesmo ajuste que ele lê
   de .lpflow/config.json (`limites`). O checklist mede TODO arquivo de imagem
   de public/ (og.jpg, icon.png e logo.png inclusive) e o total da pasta. */
const limitesDoChecklist = (() => {
  try {
    return JSON.parse(readFileSync(join(raiz, ".lpflow", "config.json"), "utf8")).limites ?? {};
  } catch {
    return {};
  }
})();
const LIMITE = {
  padrao: (limitesDoChecklist.imagemKB ?? 200) * 1024,
  hero: (limitesDoChecklist.heroKB ?? 150) * 1024,
  total: (limitesDoChecklist.publicMB ?? 1.5) * 1024 * 1024,
};
/** Folga sobre o teto: o checklist arredonda e o build copia o arquivo como está. */
const FOLGA = 0.97;
/** webp gerados nesta rodada, para o ajuste do total recomprimir sem reler o original. */
const gerados = [];

const PALETAS = {
  editorial: ["#ece7dc", "#1f4d3a"],
  noturno: ["#171717", "#3a3a3a"],
  marfim: ["#efece5", "#7a1f2b"],
};

function origemDe(base) {
  if (!existsSync(ORIGEM)) return null;
  const nome = base.split("/").pop();
  const candidato = readdirSync(ORIGEM).find((f) => f.replace(/\.[^.]+$/, "") === nome);
  return candidato ? join(ORIGEM, candidato) : null;
}

/** Degradê diagonal com grão suave, nas cores do tema. */
function placeholder(largura, altura, [a, b]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <circle cx="${largura * 0.72}" cy="${altura * 0.3}" r="${Math.min(largura, altura) * 0.28}" fill="${a}" fill-opacity="0.18"/>
  </svg>`;
  return sharp(Buffer.from(svg));
}

/* ---- Retrato sem foto do cliente --------------------------------------
   F22: bloco liso à espera da foto, na faixa escura da marca (se for escura
   de verdade) ou quase preto. F24: na página escura (noturno, modelo sempre
   escuro ou canvas escuro) o quase preto lia como área vazia; lá o bloco
   fica um pouco MAIS CLARO que o fundo da seção onde o retrato aparece
   (+0,07 de L no OKLab, mesmo matiz) e ganha borda clara fina (branco a
   14%, 2 px no 800 e no 1200, ~1 px de tela), para ler como moldura de
   propósito. MESMA regra e tabela de
   lpflow-saas/worker/etapas/retrato-vazio.ts (o worker grava o original). */
const DELTA_L = 0.07;
const OPACIDADE_BORDA = 0.14;
const hexValido = (h) =>
  h && /^#?[0-9a-f]{6}$/i.test(h) ? h.replace("#", "").toLowerCase() : null;
const paraLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const deLinear = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
function oklab(hex) {
  const h = hexValido(hex) ?? "000000";
  const [r, g, b] = [0, 2, 4].map((i) => paraLinear(parseInt(h.slice(i, i + 2), 16) / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
function hexDeOklab([L, A, B]) {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return (
    "#" +
    rgb
      .map((c) =>
        Math.round(Math.min(1, Math.max(0, deLinear(c))) * 255)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}
/** color-mix(in oklab, a p, b), p de 0 a 1. */
const misturar = (a, b, p) => a.map((v, i) => v * p + b[i] * (1 - p));
/** --color-marca-escura-funda do layout: color-mix(in oklab, escura 72%, black). */
const funda = (escura) => misturar(oklab(escura), oklab("#000000"), 0.72);
/** Fundo da seção do retrato no noturno, por modelo (medido no navegador e
    conferido com o tokens.css de cada modelo, com e sem html[data-marca]). */
const FUNDO_NOTURNO = {
  base: (p) => oklab(p.canvas ?? "#070707"),
  flauberjose: (p) =>
    p.escura ? misturar(oklab(p.escura), oklab("#ffffff"), 0.86) : oklab("#1c2438"),
  natashadiamantina: () => oklab("#171717"),
  fabianobarbosa: () => oklab("#101010"),
  lodettifabris: (p) => oklab(p.canvas ?? "#111111"),
  bezemarinho: (p) => (p.escura ? funda(p.escura) : oklab(p.canvas ?? "#2c1b27")),
  damianizaban: (p) => oklab(p.canvas ?? "#0b0b0b"),
  lorenasantos: (p) => oklab(p.canvas ?? "#141414"),
  matutino: (p) =>
    p.escura ? misturar(funda(p.escura), oklab("#121213"), 0.65) : oklab("#121213"),
  consultivo: (p) => oklab(p.canvas ?? "#0b0d10"),
  manifesto: (p) =>
    p.escura ? misturar(funda(p.escura), oklab("#0b0b0c"), 0.3) : oklab("#0b0b0c"),
  territorio: (p) => misturar(oklab(p.accent ?? "#7a4527"), oklab("#141413"), 0.07),
  // grafite da página; o retrato fica num lote ao lado do barro escuro
  chao: (p) => oklab(p.canvas ?? "#1b1815"),
  // sem faixa escura, o grafite padrão do modelo é a mesma conta com #4b4a4a
  sms: (p) =>
    p.canvas ? oklab(p.canvas) : misturar(funda(p.escura ?? "#4b4a4a"), oklab("#141312"), 0.42),
  // canvas do noturno: color-mix(in oklab, mata 22%, #0b100d); a mata é a faixa escura da marca
  curvadenivel: (p) =>
    p.canvas ? oklab(p.canvas) : misturar(oklab(p.escura ?? "#1e3b2f"), oklab("#0b100d"), 0.22),
};
const SEMPRE_ESCUROS = new Set(["fabianobarbosa"]);

/** Modelos em que o retrato vazio é um bloco de cor da própria página (o
    chao pinta o retrato como um lote de terra): nos temas claros, a faixa
    escura da marca como está (o validar já garante texto claro em cima) ou,
    sem ela, a terra do modelo, e não o quase preto. MESMA tabela em
    lpflow-saas/worker/etapas/retrato-vazio.ts. */
const FAIXA_DO_MODELO = {
  chao: "#6e2f1f",
  // avena: o arco do retrato fica no musgo; sem faixa da marca, o veludo do
  // modelo (e não o quase preto neutro, que destoa do musgo esverdeado)
  avena: "#13241b",
};

/** Tom do retrato vazio nos temas claros (F22): a faixa escura da marca, se
    for escura de verdade; senão quase preto. */
function corDoRetratoVazio(paleta = conteudo.tema?.paleta, modelo = conteudo.modelo) {
  const propria = FAIXA_DO_MODELO[modelo];
  if (propria)
    return (hexValido(paleta?.escura) ? `#${hexValido(paleta.escura)}` : propria).toLowerCase();
  const hex = /^#?([0-9a-f]{6})$/i.exec(paleta?.escura ?? "")?.[1];
  if (hex) {
    const [r, g, b] = [0, 2, 4].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    if (0.2126 * r + 0.7152 * g + 0.0722 * b <= 0.03) return `#${hex.toLowerCase()}`;
  }
  return "#121212";
}

/** Bloco e borda do retrato vazio para o conteúdo (modelo + tema). */
function retratoVazioDe(c = conteudo) {
  const bruta = c.tema?.paleta ?? {};
  const h = (x) => (hexValido(x) ? `#${hexValido(x)}` : undefined);
  const p = { accent: h(bruta.accent), escura: h(bruta.escura), canvas: h(bruta.canvas) };
  const modelo = c.modelo ?? "base";
  const escuro =
    c.tema?.id === "noturno" ||
    SEMPRE_ESCUROS.has(modelo) ||
    (p.canvas ? oklab(p.canvas)[0] < 0.5 : false);
  if (!escuro) return { cor: corDoRetratoVazio(bruta, modelo), borda: null };
  const receita = FUNDO_NOTURNO[modelo];
  const fundo = receita
    ? hexDeOklab(receita(p))
    : p.canvas && oklab(p.canvas)[0] < 0.5
      ? p.canvas
      : "#171717";
  // mesmo matiz do fundo (nos modelos tingidos pela marca, o fundo já é da marca)
  const [L, a, b] = oklab(fundo);
  const cor = hexDeOklab([Math.min(1, L + DELTA_L), a, b]);
  const borda =
    "#" +
    [1, 3, 5]
      .map((i) => parseInt(cor.slice(i, i + 2), 16))
      .map((v) =>
        Math.round(v + (255 - v) * OPACIDADE_BORDA)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("");
  return { cor, borda, fundo };
}

/** Retrato sem foto do cliente: bloco liso no tamanho pedido; na página
    escura, mais claro que o fundo e com borda de ~1 px de tela (2 px no 800
    e no 1200: o slot mostra o retrato a ~0,45x). Gerado em cada largura,
    para a borda não sair borrada do redimensionamento. */
async function retratoVazio(largura, altura) {
  const { cor, borda } = retratoVazioDe();
  if (!borda)
    return sharp({ create: { width: largura, height: altura, channels: 3, background: cor } });
  const e = Math.max(1, Math.ceil(largura / 600));
  const miolo = await sharp({
    create: { width: largura - 2 * e, height: altura - 2 * e, channels: 3, background: cor },
  })
    .png()
    .toBuffer();
  const png = await sharp({
    create: { width: largura, height: altura, channels: 3, background: borda },
  })
    .composite([{ input: miolo, left: e, top: e }])
    .png()
    .toBuffer();
  return sharp(png);
}

/* Antes parava em quality 36 e gravava o que saísse, mesmo acima do teto:
   foto com muito detalhe (fachada, estante, grão) passava de 200 KB e o job
   criar reprovava em img.peso como "bug do template". Agora desce até 30
   e, se nem assim couber, suaviza o grão (blur leve, mesma dimensão: o
   width/height declarado e o srcset continuam valendo) até caber. */
async function ateCaber(pipeline, limite) {
  let menor = null;
  const tentativas = [
    ...[82, 74, 66, 58, 50, 42, 36, 30].map((quality) => ({ quality, sigma: 0 })),
    ...[0.6, 1, 1.6, 2.5, 4].map((sigma) => ({ quality: 50, sigma })),
  ];
  for (const { quality, sigma } of tentativas) {
    const p = sigma ? pipeline.clone().blur(sigma) : pipeline.clone();
    const buffer = await p
      .webp({ quality, effort: 4, smartSubsample: quality < 50 || sigma > 0 })
      .toBuffer();
    if (buffer.length <= limite * FOLGA) {
      if (sigma)
        console.log(
          `  aviso: imagem com muito grão suavizada (blur ${sigma}) para caber em ${Math.round(limite / 1024)} KB`,
        );
      return buffer;
    }
    if (!menor || buffer.length < menor.length) menor = buffer;
  }
  console.log(
    `  aviso: não coube em ${Math.round(limite / 1024)} KB (${Math.round(menor.length / 1024)} KB)`,
  );
  return menor;
}

/** PNG de ícone e logo: paleta de 256 cores, depois 128/64/32 com dithering,
    até caber. O print de celular no campo de logo chegou a 520 KB no icon.png. */
async function pngAteCaber(pipeline, limite) {
  let menor = null;
  for (const [colours, sigma] of [
    [256, 0],
    [128, 0],
    [64, 0],
    [32, 0],
    [16, 0],
    [16, 1],
    [8, 1.6],
  ]) {
    const p = sigma ? pipeline.clone().blur(sigma) : pipeline.clone();
    const buffer = await p
      .png({
        compressionLevel: 9,
        palette: true,
        quality: 90,
        colours,
        dither: colours < 256 ? 1 : 0.5,
        effort: 10,
      })
      .toBuffer();
    if (buffer.length <= limite * FOLGA) return buffer;
    if (!menor || buffer.length < menor.length) menor = buffer;
  }
  console.log(
    `  aviso: PNG não coube em ${Math.round(limite / 1024)} KB (${Math.round(menor.length / 1024)} KB)`,
  );
  return menor;
}

async function jpegAteCaber(pipeline, limite) {
  let menor = null;
  for (const quality of [78, 70, 62, 54, 46, 38]) {
    const buffer = await pipeline.clone().jpeg({ quality, mozjpeg: true }).toBuffer();
    if (buffer.length <= limite * FOLGA) return buffer;
    if (!menor || buffer.length < menor.length) menor = buffer;
  }
  return menor;
}

/** Dimensão de um SVG: width/height do próprio arquivo ou, sem eles, o
    viewBox. `null` quando não há nenhum dos dois: o <img> da logo sairia sem
    width/height e o img.dimensoes-cls reprova. */
function dimensoesDoSvg(texto) {
  const tag = /<svg\b[^>]*>/i.exec(texto)?.[0] ?? "";
  const num = (attr) => {
    const m = new RegExp(`\\b${attr}\\s*=\\s*["']\\s*([\\d.]+)\\s*(px)?\\s*["']`, "i").exec(tag);
    return m ? Math.round(Number(m[1])) : null;
  };
  const w = num("width");
  const h = num("height");
  if (w && h) return { width: w, height: h };
  const vb = /\bviewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*["']/i.exec(
    tag,
  );
  if (vb && Number(vb[1]) > 0 && Number(vb[2]) > 0)
    return { width: Math.round(Number(vb[1])), height: Math.round(Number(vb[2])) };
  return null;
}

/** Imagens de public/ que o img.peso soma (mesmo filtro do lp-checklist). */
function imagensDePublic(dir = PUBLIC) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...imagensDePublic(p));
    else if (/\.(png|jpe?g|webp|avif|gif|svg)$/i.test(e.name))
      out.push({ path: p, bytes: statSync(p).size });
  }
  return out;
}

/* Webp de base que o conteudo.json não declara mais (o modelo usa 2 apoios e
   o template trazia apoio-3, ou um job anterior gerou 6): a página não usa e
   o img.peso soma no total de public/. Só os nomes que este script gera. */
function removerNaoDeclaradas() {
  const declaradas = new Set(
    [
      conteudo.imagens.hero,
      conteudo.imagens.retrato,
      conteudo.imagens.recorte,
      ...(conteudo.imagens.apoio ?? []),
    ]
      .filter(Boolean)
      .map((i) => i.base.split("/").pop()),
  );
  const pasta = join(PUBLIC, "img");
  if (!existsSync(pasta)) return;
  for (const f of readdirSync(pasta)) {
    const m = /^((?:hero|retrato|recorte|apoio-\d+))(?:-\d+)?\.webp$/.exec(f);
    if (m && !declaradas.has(m[1])) {
      rmSync(join(pasta, f));
      console.log(`  public/img/${f} removida (não declarada no conteudo.json)`);
    }
  }
}

/** Total de public/ acima do teto: recomprime o maior webp gerado com 80% do
    peso atual, até caber ou não haver o que apertar. */
async function caberNoTotal() {
  for (let rodada = 0; rodada < 40; rodada++) {
    const total = imagensDePublic().reduce((a, i) => a + i.bytes, 0);
    if (total <= LIMITE.total * FOLGA) return;
    const alvo = gerados
      .map((g) => ({ ...g, bytes: statSync(g.destino).size }))
      .filter((g) => g.bytes > 12 * 1024 && !g.esgotado)
      .sort((a, b) => b.bytes - a.bytes)[0];
    if (!alvo) {
      console.log(
        `  aviso: public/ com ${(total / 1024 / 1024).toFixed(2)} MB, acima de ${LIMITE.total / 1024 / 1024} MB, sem o que recomprimir`,
      );
      return;
    }
    const buffer = await ateCaber(alvo.pipeline, Math.floor(alvo.bytes * 0.8));
    if (buffer.length >= alvo.bytes)
      gerados.find((g) => g.destino === alvo.destino).esgotado = true;
    else writeFileSync(alvo.destino, buffer);
  }
}

async function gerarImagem(imagem, ehHero) {
  const origem = origemDe(imagem.base);
  const paleta = PALETAS[conteudo.tema?.id] ?? PALETAS.editorial;
  const ehRetrato = imagem.base === conteudo.imagens.retrato?.base;
  const fonte = origem
    ? sharp(origem).rotate()
    : ehRetrato
      ? await retratoVazio(imagem.maior, imagem.altura)
      : placeholder(imagem.maior, imagem.altura, paleta);
  const meta = origem ? await fonte.metadata() : { width: imagem.maior, height: imagem.altura };
  const limite = ehHero ? LIMITE.hero : LIMITE.padrao;

  for (const largura of imagem.larguras) {
    const altura = Math.round((largura / imagem.maior) * imagem.altura);
    const destino = join(
      PUBLIC,
      `${imagem.base}${largura === imagem.maior ? "" : `-${largura}`}.webp`,
    );
    mkdirSync(join(destino, ".."), { recursive: true });
    // retrato: topo-centro (a pessoa costuma estar no meio e a cabeça no alto;
    // "attention" chegou a escolher uma estante iluminada e cortar o advogado)
    const posicao = ehRetrato ? "north" : "attention";
    // recorte: a transparência é o ponto; nada de corte, só encaixe no quadro declarado
    const pipeline =
      imagem.base === conteudo.imagens.recorte?.base
        ? fonte
            .clone()
            .ensureAlpha()
            .resize(largura, altura, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
        : !origem && ehRetrato
          ? // retrato vazio: gerado na largura final, para a borda não borrar
            await retratoVazio(largura, altura)
          : fonte.clone().resize(largura, altura, { fit: "cover", position: posicao });
    writeFileSync(destino, await ateCaber(pipeline, limite));
    gerados.push({ destino, pipeline });
    console.log(
      `  ${destino.replace(raiz + "/", "")} (${largura}x${altura}${origem ? "" : ehRetrato ? `, sem foto: ${retratoVazioDe().borda ? "bloco claro com borda (página escura)" : "fundo escuro"}` : ", placeholder"})`,
    );
  }
  if (origem && (meta.width < imagem.maior || meta.height < imagem.altura)) {
    console.log(
      `  aviso: original de ${imagem.base} é menor que o declarado (${meta.width}x${meta.height})`,
    );
  }
}

/* ---- logo: fundo sólido fora, cores e tom ---------------------------- */

const distancia = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
/** Tem cor (não é cinza, preto nem branco): croma absoluto ou, nos tons
    escuros, croma relativo ao canal mais forte. */
const ehCor = ([r, g, b]) => {
  const croma = Math.max(r, g, b) - Math.min(r, g, b);
  return croma >= 28 || (croma >= 14 && croma / Math.max(r, g, b, 1) >= 0.35);
};
const hex = ([r, g, b]) => "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");

/**
 * Prepara o logo do cliente: tira o fundo quando é uma cor sólida (a maioria
 * chega como PNG/JPG com retângulo branco ou colorido), corta as sobras e
 * mede as cores dominantes e o tom. Fundo complexo (foto, degradê) fica como
 * está e o resumo avisa para virar pendência.
 */
async function prepararLogo(caminho) {
  const entrada = sharp(caminho, { density: 300 })
    .rotate()
    .ensureAlpha()
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true });
  const { data, info } = await entrada.raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const px = (x, y) => (y * w + x) * 4;

  // borda: já transparente? então o fundo já foi tirado
  const borda = [];
  for (let x = 0; x < w; x++) borda.push(px(x, 0), px(x, h - 1));
  for (let y = 0; y < h; y++) borda.push(px(0, y), px(w - 1, y));
  const transparente = borda.filter((i) => data[i + 3] < 30).length / borda.length;

  let fundoRemovido = false;
  let fundoComplexo = false;
  let fundoDaMarca = null;
  if (transparente < 0.6) {
    // cor predominante da borda
    const baldes = new Map();
    for (const i of borda) {
      const k = `${data[i] >> 3},${data[i + 1] >> 3},${data[i + 2] >> 3}`;
      baldes.set(k, (baldes.get(k) ?? 0) + 1);
    }
    const [chave, n] = [...baldes.entries()].sort((a, b) => b[1] - a[1])[0];
    const fundo = chave.split(",").map((v) => Number(v) * 8 + 4);
    if (n / borda.length >= 0.85) {
      // fundo com cor (cartão marinho com a logo dourada) é cor da marca: o
      // marinho #0a1f44 da lp-marcos-andre-fernandes sumia junto com o fundo
      if (ehCor(fundo)) fundoDaMarca = fundo;
      // flood a partir das bordas: só o fundo que toca a borda some, o miolo do desenho fica
      const visto = new Uint8Array(w * h);
      const fila = [];
      for (let x = 0; x < w; x++) fila.push(x, (h - 1) * w + x);
      for (let y = 0; y < h; y++) fila.push(y * w, y * w + w - 1);
      while (fila.length) {
        const p = fila.pop();
        if (visto[p]) continue;
        visto[p] = 1;
        const i = p * 4;
        const d = distancia([data[i], data[i + 1], data[i + 2]], fundo);
        if (d > 70) continue;
        // borda suave: perto do fundo = transparente; na transição, parcial
        data[i + 3] = d < 40 ? 0 : Math.min(data[i + 3], Math.round(((d - 40) / 30) * 255));
        const x = p % w;
        const y = (p - x) / w;
        if (x > 0) fila.push(p - 1);
        if (x < w - 1) fila.push(p + 1);
        if (y > 0) fila.push(p - w);
        if (y < h - 1) fila.push(p + w);
      }
      // o fundo também aparece "preso" dentro do desenho (miolo de letras,
      // monograma vazado): a mesma cor, com tolerância estreita, sai também
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] && distancia([data[i], data[i + 1], data[i + 2]], fundo) < 18)
          data[i + 3] = 0;
      }
      fundoRemovido = true;
    } else {
      fundoComplexo = true;
    }
  }

  // cores do que sobrou opaco, e tom: parte grande em branco (ou preto) some
  // sobre fundo igual e pede placa; logo colorido/médio não pede nada
  const contagem = new Map();
  let opacos = 0;
  let brancos = 0;
  let pretos = 0;
  let somaLum = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 200) continue;
    const r = data[i],
      g = data[i + 1],
      b = data[i + 2];
    opacos++;
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    somaLum += lum;
    const croma = Math.max(r, g, b) - Math.min(r, g, b);
    // "claro"/"escuro" pelo brilho, com ou sem cor: um nome em azul-marinho
    // some num cabeçalho preto tanto quanto um preto puro
    if (lum > 215 && croma < 40) brancos++;
    if (lum < 75) pretos++;
    // cinzas, preto e branco não são "a cor" da marca; o corte é pela
    // saturação relativa, para um marinho fechado (croma baixo em 0–255) contar
    if (!ehCor([r, g, b])) continue;
    const k = `${r >> 4},${g >> 4},${b >> 4}`;
    const balde = contagem.get(k) ?? { n: 0, r: 0, g: 0, b: 0 };
    balde.n++;
    balde.r += r;
    balde.g += g;
    balde.b += b;
    contagem.set(k, balde);
  }
  // a cor de cada balde é a média dos pixels dele (o centro do balde errava
  // até 8 por canal); o fundo com cor entra com o peso da borda
  const baldesDeCor = [...contagem.values()].map((v) => ({
    n: v.n,
    c: [v.r, v.g, v.b].map((x) => Math.round(x / v.n)),
  }));
  if (fundoDaMarca) baldesDeCor.push({ n: Infinity, c: fundoDaMarca });
  const cores = [];
  for (const { c } of baldesDeCor.sort((a, b) => b.n - a.n)) {
    if (cores.every((o) => distancia(o, c) > 60)) cores.push(c);
    if (cores.length === 3) break;
  }
  // além do branco/preto puros, a média: um dourado claro (o do João Paulo
  // Pichara, média ~170) some num cabeçalho creme tanto quanto um branco
  const mediaLum = opacos ? somaLum / opacos : 0;
  const tom = !opacos
    ? undefined
    : brancos / opacos > 0.2 || mediaLum >= 150
      ? "claro"
      : pretos / opacos > 0.2 || mediaLum <= 70
        ? "escuro"
        : undefined;

  const png = await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .trim({ threshold: 1 })
    .png()
    .toBuffer()
    .catch(() =>
      sharp(data, { raw: { width: w, height: h, channels: 4 } })
        .png()
        .toBuffer(),
    );
  return { png, cores: cores.map(hex), tom, fundoRemovido, fundoComplexo };
}

/** Iniciais do escritório para o monograma (até duas, sem "Advocacia", "e", "de"…). */
function iniciais(nome) {
  const fora =
    /^(advocacia|advogados?|advogadas?|associad[oa]s|sociedade|escrit[oó]rio|consultoria|jur[ií]dic[oa]|e|de|da|do|das|dos|&)$/i;
  const palavras = String(nome ?? "")
    .split(/[\s.]+/)
    .filter((p) => p && !fora.test(p));
  const letras = palavras.slice(0, 2).map((p) => p[0].toUpperCase());
  return letras.join("") || "E";
}

const luminancia = ([r, g, b]) => {
  const l = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2];
};
const rgbDeHex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/** Monograma do favicon: iniciais na cor da marca (faixa escura, acento ou a cor da logo). */
function monograma(paleta, coresDaLogo) {
  const fundo =
    conteudo.tema?.paleta?.escura ?? conteudo.tema?.paleta?.accent ?? coresDaLogo?.[0] ?? paleta[1];
  const texto = luminancia(rgbDeHex(fundo)) > 0.35 ? "#16161a" : "#f7f5f0";
  const letras = iniciais(conteudo.escritorio?.nomeCurto ?? conteudo.escritorio?.nome);
  const tamanho = letras.length > 1 ? 230 : 280;
  return sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" rx="96" fill="${fundo}"/><text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-family="Georgia, serif" font-size="${tamanho}" letter-spacing="4" fill="${texto}">${letras}</text></svg>`,
    ),
  );
}

/** Logo de um tom só com fundo transparente: versões clara e escura (silhueta recolorida). */
async function variantesDaLogo(png, cores) {
  const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let transparentes = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] < 30) transparentes++;
  // logo com duas cores de marca perde a identidade em silhueta: fica a placa
  if (transparentes / (info.width * info.height) < 0.15 || (cores?.length ?? 0) > 1) return null;
  const pintar = async (rgb, nome) => {
    const out = Buffer.from(data);
    for (let i = 0; i < out.length; i += 4) [out[i], out[i + 1], out[i + 2]] = rgb;
    const destino = join(PUBLIC, "img", nome);
    writeFileSync(
      destino,
      await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
        .resize({ height: 320, withoutEnlargement: true })
        .png({ compressionLevel: 9, palette: true, quality: 90, effort: 10 })
        .toBuffer(),
    );
    return `/img/${nome}`;
  };
  return {
    clara: await pintar([245, 243, 239], "logo-clara.png"),
    escura: await pintar([22, 22, 26], "logo-escura.png"),
  };
}

async function gerarIcones() {
  const logo = origemDe("/img/logo");
  const paleta = PALETAS[conteudo.tema?.id] ?? PALETAS.editorial;
  // SVG também é medido (tom e cores): um SVG azul-marinho sumia no header
  // preto da BARA (09/10/2026) porque nunca ganhava a placa. O arquivo
  // publicado continua sendo o SVG original.
  const preparado = logo ? await prepararLogo(logo) : null;
  // imagens-origem/icone.* (quadrado, só o símbolo ou as iniciais) vence a
  // logo inteira: logo horizontal com nome fica ilegível em 32 px na aba.
  // Sem ícone, logo larga (horizontal) vira favicon por monograma
  // (Lourenço de Oliveira, De Lima, corrigidos à mão)
  const icone = origemDe("/img/icone");
  const metaLogo = logo && !icone ? await sharp(preparado ? preparado.png : logo).metadata() : null;
  const larga = Boolean(metaLogo && metaLogo.width / metaLogo.height >= 1.8);
  const base = icone
    ? sharp(icone).resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    : logo && !larga
      ? sharp(preparado ? preparado.png : logo, { density: 300 }).resize(512, 512, {
          fit: "contain",
          background: paleta[0],
        })
      : monograma(paleta, preparado?.cores);
  if (larga)
    console.log(`  favicon por monograma (logo ${metaLogo.width}x${metaLogo.height} é larga)`);
  writeFileSync(
    join(raiz, "src", "app", "icon.png"),
    await base
      .clone()
      .png({ compressionLevel: 9, palette: true, quality: 90, effort: 10 })
      .toBuffer(),
  );
  writeFileSync(
    join(PUBLIC, "apple-icon.png"),
    await pngAteCaber(base.clone().resize(180, 180), LIMITE.padrao),
  );
  writeFileSync(join(PUBLIC, "icon.png"), await pngAteCaber(base.clone(), LIMITE.padrao));

  // Navegadores pedem /favicon.ico por conta própria; sem o arquivo o console
  // registra um 404 e build.console-limpo reprova. PNG de 32px com esse nome serve.
  writeFileSync(
    join(PUBLIC, "favicon.ico"),
    await pngAteCaber(base.clone().resize(32, 32), LIMITE.padrao),
  );

  // og.jpg em imagens-origem (opcional): arte pronta de 1200x630; sem ela,
  // recorte do retrato; sem foto do cliente, do hero (F22: o retrato vazio
  // é um bloco escuro e daria uma prévia preta no WhatsApp)
  const ogPronta = join(ORIGEM, "og.jpg");
  if (existsSync(ogPronta)) {
    writeFileSync(
      join(PUBLIC, "og.jpg"),
      await jpegAteCaber(sharp(ogPronta).resize(1200, 630, { fit: "cover" }), LIMITE.padrao),
    );
  } else {
    const retrato = origemDe(conteudo.imagens.retrato.base);
    const hero = retrato ? null : origemDe(conteudo.imagens.hero.base);
    const fundoOg =
      retrato || hero ? sharp(retrato ?? hero).rotate() : placeholder(1200, 630, paleta);
    const og = fundoOg.resize(1200, 630, { fit: "cover", position: "attention" });
    writeFileSync(join(PUBLIC, "og.jpg"), await jpegAteCaber(og, LIMITE.padrao));
  }

  // escudos da marca para lockups (opcionais, ex.: modelo leonardoantar):
  // só o símbolo, sem o nome, que o modelo escreve em tipografia real
  for (const nome of ["marca-icone.png", "marca-icone-clara.png"]) {
    const origem = join(ORIGEM, nome);
    if (existsSync(origem)) {
      mkdirSync(join(PUBLIC, "img"), { recursive: true });
      // copiado como está; só recomprime se passar do teto do img.peso
      writeFileSync(
        join(PUBLIC, "img", nome),
        statSync(origem).size > LIMITE.padrao * FOLGA
          ? await pngAteCaber(sharp(origem), LIMITE.padrao)
          : readFileSync(origem),
      );
      console.log(`  public/img/${nome}`);
    }
  }

  if (logo) {
    let ext = logo.endsWith(".svg") ? "svg" : "png";
    /* SVG sem width/height nem viewBox deixava o <img> da logo sem dimensão
       (img.dimensoes-cls), e SVG com bitmap embutido passava de 200 KB
       (img.peso): nos dois casos a logo publicada vira o PNG preparado. */
    const svgDim = ext === "svg" ? dimensoesDoSvg(readFileSync(logo, "utf8")) : null;
    if (ext === "svg" && (!svgDim || statSync(logo).size > LIMITE.padrao * FOLGA)) {
      console.log(
        `  aviso: logo SVG ${svgDim ? `de ${Math.round(statSync(logo).size / 1024)} KB` : "sem dimensão declarada"}: publicada como PNG`,
      );
      ext = "png";
    }
    const destino = join(PUBLIC, "img", `logo.${ext}`);
    rmSync(join(PUBLIC, "img", `logo.${ext === "svg" ? "png" : "svg"}`), { force: true });
    if (ext === "svg") writeFileSync(destino, readFileSync(logo));
    else
      writeFileSync(
        destino,
        // 320 px de altura: nítido em tela retina no rodapé (h-20 = 80 px)
        await pngAteCaber(
          sharp(preparado.png).resize({ height: 320, withoutEnlargement: true }),
          LIMITE.padrao,
        ),
      );
    const gerado = ext === "svg" ? svgDim : await sharp(destino).metadata();
    console.log(
      `  public/img/logo.${ext} (${gerado.width}x${gerado.height}${preparado?.fundoRemovido ? ", fundo removido" : ""}${preparado?.fundoComplexo ? ", fundo complexo mantido" : ""}${preparado?.cores?.length ? `, cores ${preparado.cores.join(" ")}` : ""})`,
    );
    const variantes =
      ext === "png" && preparado?.tom
        ? await variantesDaLogo(preparado.png, preparado.cores)
        : null;
    if (variantes) console.log("  public/img/logo-clara.png e logo-escura.png (logo de um tom)");
    resumo.logo = {
      src: `/img/logo.${ext}`,
      largura: gerado.width,
      altura: gerado.height,
      ...(preparado ? { tom: preparado.tom, cores: preparado.cores } : {}),
      ...(variantes ? { variantes } : {}),
    };
    resumo.logoFundoComplexo = Boolean(preparado?.fundoComplexo);
  }
  console.log("  icon.png, apple-icon.png, og.jpg");
}

if (soLogo) {
  const logo = origemDe("/img/logo");
  const medido = logo ? await prepararLogo(logo) : null;
  console.log(JSON.stringify({ logo: medido ? { tom: medido.tom, cores: medido.cores } : null }));
  process.exit(0);
}

const resumo = { logo: null, geradoEm: new Date().toISOString() };
console.log("imagens:");
await gerarImagem(conteudo.imagens.hero, true);
await gerarImagem(conteudo.imagens.retrato, false);
if (conteudo.imagens.recorte) await gerarImagem(conteudo.imagens.recorte, false);
for (const apoio of conteudo.imagens.apoio ?? []) await gerarImagem(apoio, false);
await gerarIcones();
removerNaoDeclaradas();
await caberNoTotal();
// O worker lê este resumo para preencher `imagens.logo` no conteudo.json.
mkdirSync(join(raiz, ".lpflow", "cache"), { recursive: true });
writeFileSync(
  join(raiz, ".lpflow", "cache", "imagens.json"),
  JSON.stringify(resumo, null, 2) + "\n",
);
