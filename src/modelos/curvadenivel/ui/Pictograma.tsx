import type { ReactNode } from "react";

/**
 * Pictogramas de levantamento para as frentes: o card se sustenta com o
 * desenho, sem foto. Traço único (1.5 no viewBox de 48), cantos redondos,
 * e cada traço com pathLength=1 para se desenhar ao entrar na tela
 * (tokens.css, .cn-picto).
 */
export type TipoPictograma =
  "lote" | "gleba" | "poligonal" | "predio" | "nascente" | "documento" | "marco";

const T = { pathLength: 1 } as const;

const DESENHOS: Record<TipoPictograma, ReactNode> = {
  // quadra urbana dividida em lotes, um deles marcado
  lote: (
    <>
      <rect x="6" y="9" width="36" height="30" rx="0.5" {...T} />
      <path d="M18 9v15M30 9v15M6 24h36M24 24v15" {...T} />
      <path d="M31.5 27.5h7v8h-7z" {...T} className="cn-apoio-traco" />
    </>
  ),
  // gleba rural com as linhas de plantio
  gleba: (
    <>
      <path d="M5 31 13 11l19-5 11 13-4 20-23 3Z" {...T} />
      <path d="M12 21 35 14.5M10.5 27.5 39 20M12 34l26.5-7.5" {...T} />
      <path d="M16 40.5 38 34" {...T} className="cn-apoio-traco" />
    </>
  ),
  // poligonal georreferenciada: perímetro e vértices medidos
  poligonal: (
    <>
      <path d="M8 15 27 6l15 12-5 22-25-3Z" {...T} />
      {[
        [8, 15],
        [27, 6],
        [42, 18],
        [37, 40],
        [12, 37],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" fill="currentColor" {...T} />
      ))}
      <path d="M17 22l7 3 6-4 3 8-9 4Z" {...T} className="cn-apoio-traco" />
    </>
  ),
  // bloco de condomínio
  predio: (
    <>
      <path d="M13 42V9h15v33M28 18h9v24" {...T} />
      <path d="M17.5 15h6M17.5 21h6M17.5 27h6M17.5 33h6M31.5 24h2M31.5 30h2" {...T} />
      <path d="M5 42h38" {...T} className="cn-apoio-traco" />
    </>
  ),
  // nascente: gota e o curso d'água
  nascente: (
    <>
      <path d="M24 6c6 8 10 13.5 10 19a10 10 0 0 1-20 0c0-5.5 4-11 10-19Z" {...T} />
      <path d="M19.5 26.5a5 5 0 0 0 4 4.5" {...T} />
      <path
        d="M5 41c3.5-2.5 6.5-2.5 10 0s6.5 2.5 10 0 6.5-2.5 10 0 4.5 2 8 0"
        {...T}
        className="cn-agua"
      />
    </>
  ),
  // documento: matrícula, contrato, escritura
  documento: (
    <>
      <path d="M11 5h18l9 9v29H11Z" {...T} />
      <path d="M29 5v9h9M16.5 21h15M16.5 27h15M16.5 33h9" {...T} />
      <path d="M28 37.5l3 3 6-7" {...T} className="cn-apoio-traco" />
    </>
  ),
  // marco geodésico (reserva)
  marco: (
    <>
      <path d="M24 7 41 38H7Z" {...T} />
      <path d="M24 17v15M16.5 29.5h15" {...T} />
      <circle cx="24" cy="27" r="2.5" {...T} className="cn-apoio-traco" />
    </>
  ),
};

/** Palavras que puxam cada pictograma, na ordem de prioridade. */
const REGRAS: [TipoPictograma, RegExp][] = [
  ["predio", /condomin|predio|edific|incorpora|sindic|vertical/],
  [
    "nascente",
    /ambient|agua|hidric|nascente|florest|licencia|car\b|reserva legal|app\b|desmat|ibama/,
  ],
  [
    "poligonal",
    /georref|usucap|regulariza|reurb|fundiar|demarca|retifica|divisa|limite|posse|incra|sigef/,
  ],
  ["gleba", /agrar|rural|agro|arrenda|parceria|fazenda|produtor|cpr|lavoura|safra|terra|campo/],
  ["lote", /imobili|lote|urban|compra|venda|loca|alug|terreno|obra|construt/],
  [
    "documento",
    /contrat|inventar|sucess|heranc|famil|document|escritur|registr|cartor|matricul|testament/,
  ],
];

/** Normaliza para comparar sem acento e sem caixa. */
const normal = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/**
 * Escolhe o pictograma pelo texto da frente: primeiro o título e a
 * etiqueta, depois a descrição. Sem palavra conhecida, o marco.
 */
export function pictogramaDe(
  rotulo: string,
  etiqueta = "",
  descricao = "",
): TipoPictograma | undefined {
  for (const texto of [`${rotulo} ${etiqueta}`, descricao]) {
    const t = normal(texto);
    const achado = REGRAS.find(([, r]) => r.test(t));
    if (achado) return achado[0];
  }
  return undefined;
}

/** Ordem de reserva para frentes fora do nicho: desenhos neutros, sem repetir. */
const RESERVA: TipoPictograma[] = ["documento", "marco", "poligonal", "lote", "predio", "gleba"];

/**
 * Pictogramas de uma lista de frentes: o que o texto pede e, para as que
 * não casam com nada (um escritório de outra área), o próximo desenho
 * neutro ainda não usado na seção, para a grade não repetir o mesmo marco.
 */
export function pictogramasDe(
  itens: readonly { rotulo: string; etiqueta?: string; descricao: string }[],
): TipoPictograma[] {
  const achados = itens.map((i) => pictogramaDe(i.rotulo, i.etiqueta, i.descricao));
  const usados = new Set(achados.filter(Boolean));
  const livres = RESERVA.filter((t) => !usados.has(t));
  let k = 0;
  return achados.map((t) => t ?? livres[k++ % Math.max(livres.length, 1)] ?? "marco");
}

export function Pictograma({ tipo, className = "" }: { tipo: TipoPictograma; className?: string }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 48 48"
      className={`cn-picto ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {DESENHOS[tipo]}
    </svg>
  );
}
