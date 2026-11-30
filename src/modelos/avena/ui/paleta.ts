/**
 * As cinco superfícies do modelo (papel, musgo, veludo, névoa e areia) e as
 * cores do selo de cera, resolvidas no build a partir da marca do cliente.
 *
 * - A faixa escura da marca (tema.paleta.escura) dá o matiz do veludo, do
 *   musgo, da névoa, do texto e da cera do selo. Sem ela, o acento (que vem
 *   da logo) escurecido; sem nenhum dos dois, o verde do modelo. A cor da
 *   logo vence o briefing: aqui nenhuma cor do modelo passa por cima dela.
 * - O apoio (tema.paleta.apoio) vira a areia: caixas de destaque e o botão
 *   sobre fundo escuro. Sem apoio, um acento claro serve; senão, a areia
 *   padrão.
 * - O acento (tema.paleta.accent) é o botão nas superfícies claras.
 *
 * As luminosidades e os cromas foram medidos na página de origem, então sem
 * paleta o modelo sai igual a ela. O texto de cada superfície é conferido
 * por contraste (hi 7:1, mid 4.5:1, low 4.5:1), e a superfície escurece até
 * o texto claro passar: qualquer marca dentro das regras funciona.
 */
import { conteudo } from "@/conteudo/carregar";
import { contraste } from "@/lib/contraste";
import { comLuzECroma, croma, escurecer, luz, misturar, oklab } from "./cor";

type Paleta = { accent?: string; apoio?: string; escura?: string; canvas?: string; hi?: string };

/** Padrões da página de origem. */
export const PADRAO = {
  escura: "#1f3a2c",
  areia: "#c6b79a",
} as const;

/** Papel claro por tema: marfim é o da origem; editorial é mais quente. */
const PAPEL = {
  marfim: { canvas: "#f3efe7", carbon: "#ebe5da", panel: "#faf8f3", hover: "#fffdf8" },
  editorial: { canvas: "#efe7d8", carbon: "#e6dcc9", panel: "#f7f1e6", hover: "#fbf6ec" },
} as const;

export type Superficie = {
  canvas: string;
  carbon: string;
  panel: string;
  panelHover: string;
  hi: string;
  mid: string;
  low: string;
  line: string;
  line2: string;
  accent: string;
  accentHover: string;
  onAccent: string;
  escuro: boolean;
};

const hexOk = (x?: string) => (x && /^#[0-9a-f]{6}$/i.test(x) ? x.toLowerCase() : undefined);

/** O matiz da marca: a faixa escura; senão o acento escurecido; senão o verde. */
export function escuraDaMarca(p: Paleta): string {
  const escura = hexOk(p.escura);
  if (escura) return escura;
  const accent = hexOk(p.accent);
  if (accent) return comLuzECroma(accent, 0.32, Math.min(croma(accent), 0.09));
  return PADRAO.escura;
}

/** Croma de referência: o da marca, com teto para o veludo não virar neon. */
function cromaBase(escura: string) {
  return Math.min(croma(escura), 0.11);
}

/** O tom mais apagado de `hi` em direção a `fundo` que ainda passa em `alvo`:1. */
function atenuado(hi: string, fundo: string, alvo: number, desde = 0.55): string {
  for (let peso = desde; peso < 1; peso += 0.02) {
    const cor = misturar(hi, fundo, peso);
    if (contraste(cor, fundo) >= alvo) return cor;
  }
  return hi;
}

/** Texto claro e escuro com o matiz da marca. */
function tintas(escura: string) {
  const C = cromaBase(escura);
  return {
    claro: comLuzECroma(escura, 0.955, Math.min(C * 0.3, 0.012)),
    escuro: comLuzECroma(escura, 0.25, Math.min(C * 0.7, 0.04)),
  };
}

/** Escurece a superfície até o texto claro passar 7:1 (marca de faixa média). */
function garantirEscuro(fundo: string, claro: string): string {
  let cor = fundo;
  for (let i = 0; i < 30 && contraste(claro, cor) < 7; i++) {
    cor = comLuzECroma(cor, luz(cor) - 0.015, croma(cor));
  }
  return cor;
}

function superficieEscura(
  fundo: string,
  escura: string,
  botao: string,
  deltaPanel = 0.045,
): Superficie {
  const { claro, escuro } = tintas(escura);
  const canvas = garantirEscuro(fundo, claro);
  const L = luz(canvas);
  const C = croma(canvas);
  return {
    canvas,
    carbon: comLuzECroma(canvas, Math.max(0.1, L - 0.03), C),
    panel: comLuzECroma(canvas, L + deltaPanel, C * 1.1),
    panelHover: comLuzECroma(canvas, L + deltaPanel + 0.025, C * 1.1),
    hi: claro,
    mid: atenuado(claro, canvas, 7),
    low: atenuado(claro, canvas, 4.8),
    line: misturar(claro, canvas, 0.14),
    line2: misturar(claro, canvas, 0.3),
    accent: botao,
    accentHover: misturar(botao, claro, 0.7),
    onAccent: contraste(botao, escuro) >= contraste(botao, claro) ? escuro : claro,
    escuro: true,
  };
}

function superficieClara(
  base: { canvas: string; carbon: string; panel: string; hover: string },
  escura: string,
  botao: string,
  hiCliente?: string,
): Superficie {
  const { escuro } = tintas(escura);
  const hi = hiCliente && contraste(hiCliente, base.canvas) >= 7 ? hiCliente : escuro;
  // mid e low conferidos também sobre o carbon (FAQ) e o panel (cartões)
  const pior = [base.canvas, base.carbon].reduce((a, b) => (luz(a) < luz(b) ? a : b));
  return {
    canvas: base.canvas,
    carbon: base.carbon,
    panel: base.panel,
    panelHover: base.hover,
    hi,
    mid: atenuado(hi, pior, 7.5, 0.6),
    low: atenuado(hi, pior, 5, 0.5),
    line: misturar(hi, base.canvas, 0.14),
    line2: misturar(hi, base.canvas, 0.3),
    accent: botao,
    accentHover: escurecer(botao, 0.18),
    onAccent: contraste(botao, "#ffffff") >= contraste(botao, escuro) ? "#ffffff" : escuro,
    escuro: false,
  };
}

/** A areia: apoio do cliente, ou acento claro, ou a padrão; sempre clara. */
export function areiaDaMarca(p: Paleta): string {
  const apoio = hexOk(p.apoio);
  const accent = hexOk(p.accent);
  const fonte = apoio ?? (accent && luz(accent) > 0.6 ? accent : undefined);
  if (!fonte) return PADRAO.areia;
  // mesma luz da areia de origem; croma entre 0,03 (não vira cinza) e 0,085
  return comLuzECroma(fonte, 0.784, Math.min(Math.max(croma(fonte), 0.03), 0.085));
}

export type Paleta5 = {
  pagina: Superficie;
  musgo: Superficie;
  veludo: Superficie;
  nevoa: Superficie;
  areia: Superficie;
  selo: {
    claro: string;
    meio: string;
    fundo: string;
    miolo: string;
    mioloFundo: string;
    aro: string;
    sulco: string;
    relevo: string;
    brilho: string;
  };
};

export function calcularPaleta(
  p: Paleta = conteudo.tema.paleta ?? {},
  tema: string = conteudo.tema.id,
): Paleta5 {
  const escura = escuraDaMarca(p);
  const C = cromaBase(escura);
  const areia = areiaDaMarca(p);
  const papel = tema === "editorial" ? PAPEL.editorial : PAPEL.marfim;
  const canvasCliente = hexOk(p.canvas);
  const basePapel =
    canvasCliente && luz(canvasCliente) > 0.85
      ? {
          canvas: canvasCliente,
          carbon: comLuzECroma(
            canvasCliente,
            luz(canvasCliente) - 0.03,
            croma(canvasCliente) * 1.3,
          ),
          panel: comLuzECroma(
            canvasCliente,
            Math.min(0.985, luz(canvasCliente) + 0.02),
            croma(canvasCliente) * 0.6,
          ),
          hover: comLuzECroma(
            canvasCliente,
            Math.min(0.99, luz(canvasCliente) + 0.03),
            croma(canvasCliente) * 0.5,
          ),
        }
      : papel;

  // botão nas superfícies claras: o acento da marca; sem ele, a faixa escura
  // na luz do verde de origem
  const accent = hexOk(p.accent) ?? comLuzECroma(escura, Math.min(luz(escura), 0.322), C);

  const veludo = comLuzECroma(escura, 0.188, C * 0.43);
  const musgo = comLuzECroma(escura, 0.416, Math.min(C * 0.66, 0.045));
  const nevoa = comLuzECroma(escura, 0.782, Math.min(C * 0.2, 0.012));

  const t = tintas(escura);
  const areiaSup = superficieClara(
    { canvas: areia, carbon: areia, panel: areia, hover: areia },
    escura,
    t.escuro,
  );

  return {
    pagina: superficieClara(basePapel, escura, accent, hexOk(p.hi)),
    musgo: superficieEscura(musgo, escura, areia, 0.036),
    veludo: superficieEscura(veludo, escura, areia),
    nevoa: superficieClara(
      {
        canvas: nevoa,
        carbon: comLuzECroma(nevoa, 0.755, croma(nevoa)),
        panel: comLuzECroma(nevoa, 0.82, croma(nevoa)),
        hover: comLuzECroma(nevoa, 0.845, croma(nevoa)),
      },
      escura,
      accent,
    ),
    areia: areiaSup,
    selo: {
      claro: comLuzECroma(escura, 0.44, C * 1.08),
      meio: comLuzECroma(escura, 0.322, C),
      fundo: comLuzECroma(escura, 0.2, C * 0.58),
      miolo: comLuzECroma(escura, 0.34, C * 0.9),
      mioloFundo: comLuzECroma(escura, 0.245, C * 0.75),
      aro: comLuzECroma(escura, 0.56, C * 0.6),
      sulco: comLuzECroma(escura, 0.12, C * 0.4),
      relevo: comLuzECroma(escura, 0.17, C * 0.5),
      brilho: comLuzECroma(escura, 0.62, C * 0.55),
    },
  };
}

function bloco(s: Superficie): string {
  return [
    `--color-canvas:${s.canvas}`,
    `--color-carbon:${s.carbon}`,
    `--color-panel:${s.panel}`,
    `--color-panel-hover:${s.panelHover}`,
    `--color-hi:${s.hi}`,
    `--color-mid:${s.mid}`,
    `--color-low:${s.low}`,
    `--color-line:${s.line}`,
    `--color-line-2:${s.line2}`,
    `--color-invert:${s.hi}`,
    `--color-accent:${s.accent}`,
    `--color-accent-hover:${s.accentHover}`,
    `--color-on-accent:${s.onAccent}`,
    `color-scheme:${s.escuro ? "dark" : "light"}`,
  ].join(";");
}

/** O CSS das superfícies: o papel na raiz e um bloco por `data-tom`. */
export function cssDaPaleta(paleta: Paleta5 = calcularPaleta()): string {
  const r = 'html[data-modelo="avena"]';
  const s = paleta.selo;
  return [
    // a raiz vence o tema pela especificidade; a paleta inline do cliente
    // (accent, canvas, hi) continua vencendo tudo, e é a mesma da conta acima
    `${r}[data-tema]{${bloco(paleta.pagina)};--av-veludo:${paleta.veludo.canvas};--av-selo-claro:${s.claro};--av-selo-meio:${s.meio};--av-selo-fundo:${s.fundo};--av-selo-miolo:${s.miolo};--av-selo-miolo-fundo:${s.mioloFundo};--av-selo-aro:${s.aro};--av-selo-sulco:${s.sulco};--av-selo-relevo:${s.relevo};--av-selo-brilho:${s.brilho}}`,
    `${r} [data-tom="musgo"]{${bloco(paleta.musgo)}}`,
    `${r} [data-tom="veludo"]{${bloco(paleta.veludo)}}`,
    `${r} [data-tom="nevoa"]{${bloco(paleta.nevoa)}}`,
    `${r} [data-tom="areia"]{${bloco(paleta.areia)}}`,
  ].join("\n");
}

/** Tabela de contraste de cada superfície (para o teste do modelo). */
export function tabelaDeContraste(paleta: Paleta5 = calcularPaleta()) {
  const { selo, ...superficies } = paleta;
  void selo;
  return Object.entries(superficies).map(([nome, s]) => ({
    nome,
    hi: contraste(s.hi, s.canvas),
    mid: contraste(s.mid, s.canvas),
    low: contraste(s.low, s.canvas),
    midCarbon: contraste(s.mid, s.carbon),
    botao: contraste(s.onAccent, s.accent),
  }));
}

export { oklab };
