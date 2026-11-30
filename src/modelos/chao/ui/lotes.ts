/**
 * Os lotes: blocos de cor chapada que compõem a página como a vista de cima
 * de um loteamento ou de talhões. A cor é o que distingue um bloco do outro,
 * então ela sai da marca do cliente (faixa escura e apoio) e o texto de cada
 * lote é escolhido aqui, por contraste medido, e não fixado no CSS: uma marca
 * de faixa escura média ou de apoio claro inverteria um texto fixo.
 *
 * Tudo roda no build. O resultado vira um bloco de CSS (`cssDosLotes`) com
 * uma classe por lote (`.ch-lote-terra`…) que redefine os tokens semânticos
 * (`--color-hi`, `--color-mid`…) dentro do bloco, e a tabela de contraste
 * (`tabelaDeContraste`) que o teste do modelo confere.
 */
import { conteudo } from "@/conteudo/carregar";
import { comLuz, comLuzECroma, contraste, croma, escurecer, luz, misturar } from "./cor";

export type NomeLote = "terra" | "cerrado" | "barro" | "grafite" | "palha";
export const NOMES_LOTE: readonly NomeLote[] = ["terra", "cerrado", "barro", "grafite", "palha"];

type Tema = "editorial" | "marfim" | "noturno";
type Paleta = { accent?: string; apoio?: string; escura?: string; canvas?: string };

/** Os dois tons de texto possíveis sobre um lote: papel quente e grafite. */
export const CLARO = "#faf5ec";
export const ESCURO = "#1c1814";

/** Padrões do modelo, sem paleta do cliente. */
export const PADRAO = {
  terra: "#6e2f1f",
  cerrado: "#4e5c31",
  palha: "#c9a45c",
} as const;

/** O que muda por tema: a página e os dois lotes neutros (barro e grafite). */
export const POR_TEMA: Record<Tema, { canvas: string; barro: string; grafite: string }> = {
  editorial: { canvas: "#ebe0cf", barro: "#d6c3a4", grafite: "#262320" },
  marfim: { canvas: "#f4f0e8", barro: "#e3d6c2", grafite: "#2a2724" },
  noturno: { canvas: "#1b1815", barro: "#2f2924", grafite: "#0f0d0b" },
};

export type Lote = {
  fundo: string;
  hover: string;
  hi: string;
  mid: string;
  low: string;
  enfase: string;
  botao: string;
  botaoTexto: string;
};

/** O tom de texto (claro ou escuro) com mais contraste sobre `fundo`. */
export function textoSobre(fundo: string): string {
  return contraste(CLARO, fundo) >= contraste(ESCURO, fundo) ? CLARO : ESCURO;
}

/** O tom mais apagado de `hi` em direção ao fundo que ainda passa em `alvo`:1. */
function atenuado(hi: string, fundo: string, alvo: number): string {
  for (let peso = 0.62; peso < 1; peso += 0.02) {
    const cor = misturar(hi, fundo, peso);
    if (contraste(cor, fundo) >= alvo) return cor;
  }
  return hi;
}

/** A faixa escura da marca um pouco mais clara (ou mais funda, se já for
 *  média), longe o bastante para os dois lotes se distinguirem lado a lado e
 *  escura o bastante para o texto claro passar com folga (6:1). */
function segundoTom(escura: string): string {
  const L = luz(escura);
  for (const delta of [0.12, 0.1, 0.08, -0.08, -0.1, -0.12, -0.16]) {
    const cor = comLuz(escura, Math.min(0.9, Math.max(0.12, L + delta)), 0.9);
    if (contraste(CLARO, cor) >= 6) return cor;
  }
  return comLuz(escura, Math.max(0.12, L - 0.16), 0.9);
}

/** A palha da marca: o apoio é cor de texto (o schema exige 4.5:1 sobre o
 *  canvas), quase sempre escuro, então vira o mesmo matiz clareado até o tom
 *  de palha. O croma tem piso (0,07, perto do da palha padrão): um apoio
 *  pardo ou acinzentado clareado sem piso virava bege-cinza e o lote perdia
 *  o calor. Apoio neutro de verdade (sem matiz) fica com a palha do modelo. */
export function palhaDa(apoio: string): string {
  const c = croma(apoio);
  if (c < 0.025) return PADRAO.palha;
  return comLuzECroma(apoio, Math.max(0.76, luz(apoio)), Math.min(0.11, Math.max(0.07, c * 0.6)));
}

/** As cores-base dos lotes para um tema e uma paleta de marca. */
export function coresBase(tema: Tema, paleta: Paleta = {}) {
  const t = POR_TEMA[tema];
  const terra = paleta.escura ?? PADRAO.terra;
  // com a faixa escura da marca, o segundo tom das faixas é a mesma cor
  // mais clara (verde-cerrado só no padrão: ao lado de um marinho, viraria
  // lama); sem ela, o verde do cerrado
  const cerrado = paleta.escura ? segundoTom(paleta.escura) : PADRAO.cerrado;
  const palha = paleta.apoio ? palhaDa(paleta.apoio) : PADRAO.palha;
  return {
    canvas: paleta.canvas ?? t.canvas,
    terra,
    cerrado,
    barro: t.barro,
    grafite: t.grafite,
    palha,
    accent: paleta.accent ?? terra,
  };
}

/** Resolve um lote: fundo, os três níveis de texto, a ênfase e o botão. */
export function resolverLote(nome: NomeLote, base: ReturnType<typeof coresBase>): Lote {
  const fundo = base[nome];
  const hi = textoSobre(fundo);
  const escuro = hi === CLARO;
  // ênfase do título: a palha nos lotes escuros, a terra nos claros, se
  // passarem como texto grande (3:1); senão o próprio texto
  const candidataEnfase = escuro ? base.palha : base.terra;
  const enfase =
    nome !== "palha" && candidataEnfase !== fundo && contraste(candidataEnfase, fundo) >= 3.2
      ? candidataEnfase
      : hi;
  // botão cheio: o acento da marca, senão a palha, senão o grafite, o que
  // primeiro se destacar do lote (3:1, contraste de componente)
  const botao =
    [base.accent, base.palha, base.grafite, CLARO].find((c) => contraste(c, fundo) >= 3) ??
    textoSobre(fundo);
  return {
    fundo,
    hover: escurecer(fundo, 0.06),
    hi,
    mid: atenuado(hi, fundo, 5.4),
    low: atenuado(hi, fundo, 4.8),
    enfase,
    botao,
    botaoTexto: textoSobre(botao),
  };
}

const temaAtual = conteudo.tema.id as Tema;
const paletaAtual: Paleta = conteudo.tema.paleta ?? {};
export const BASE = coresBase(temaAtual, paletaAtual);
export const LOTES = Object.fromEntries(
  NOMES_LOTE.map((n) => [n, resolverLote(n, BASE)]),
) as Record<NomeLote, Lote>;

/** Ênfase dos títulos sobre a página: terra nos temas claros, palha no
 *  escuro, com a mesma régua (texto grande, ≥ 4.5:1 para sobrar folga). */
function enfaseDaPagina(base: ReturnType<typeof coresBase>): string {
  const candidata = temaAtual === "noturno" ? base.palha : base.terra;
  return contraste(candidata, base.canvas) >= 4.5 ? candidata : "var(--color-hi)";
}

/** O CSS que a página carrega (ui/EstiloLotes): uma classe por lote. */
export function cssDosLotes(): string {
  const raiz = `html[data-modelo="chao"]{--ch-enfase:${enfaseDaPagina(BASE)};${NOMES_LOTE.map(
    (n) => `--ch-${n}:${LOTES[n].fundo};`,
  ).join("")}}`;
  const classes = NOMES_LOTE.map((n) => {
    const l = LOTES[n];
    return (
      `html[data-modelo="chao"] .ch-lote-${n}{background-color:${l.fundo};` +
      `--ch-lote:${l.fundo};--ch-lote-hover:${l.hover};` +
      `--color-hi:${l.hi};--color-mid:${l.mid};--color-low:${l.low};` +
      `--color-line:color-mix(in oklab,${l.hi} 22%,transparent);` +
      `--color-line-2:color-mix(in oklab,${l.hi} 40%,transparent);` +
      `--ch-enfase:${l.enfase};--ch-botao:${l.botao};--ch-botao-texto:${l.botaoTexto};` +
      `color:${l.mid};}`
    );
  }).join("");
  return raiz + classes;
}

/** Contraste de cada par texto/fundo dos lotes (para o teste e a nota). */
export function tabelaDeContraste(lotes: Record<NomeLote, Lote> = LOTES) {
  return NOMES_LOTE.map((n) => {
    const l = lotes[n];
    return {
      lote: n,
      fundo: l.fundo,
      texto: l.hi,
      hi: contraste(l.hi, l.fundo),
      mid: contraste(l.mid, l.fundo),
      low: contraste(l.low, l.fundo),
      enfase: contraste(l.enfase, l.fundo),
      botao: contraste(l.botao, l.fundo),
      botaoTexto: contraste(l.botaoTexto, l.botao),
    };
  });
}
