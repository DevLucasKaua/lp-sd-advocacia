type OrnamentoProps = {
  /** Inclui a cor (ex.: "text-mid" ou "text-canvas"): não há cor embutida. */
  className?: string;
};

/** Folha em amêndoa, com a base na origem e a ponta em x = 26. */
const FOLHA = "M0 0 Q13 -8.5 26 0 Q13 8.5 0 0 Z";

const FOLHAS = [
  { x: 42, y: 121, rotacao: -158 },
  { x: 74, y: 124, rotacao: -14 },
  { x: 118, y: 120, rotacao: -162 },
  { x: 150, y: 112, rotacao: -26 },
  { x: 192, y: 92, rotacao: -196 },
  { x: 216, y: 70, rotacao: -54 },
];

/**
 * Ramo curvo de linha fina (1px), puramente decorativo: sempre `aria-hidden`,
 * nunca carrega informação. Fica no cabeçalho do painel do método e no canto
 * da faixa de contato.
 */
export function Ornamento({ className = "" }: OrnamentoProps) {
  return (
    <span className={`block opacity-70 ${className}`}>
      <svg
        viewBox="0 0 260 140"
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        focusable="false"
      >
        <path
          d="M6 118C68 130 158 124 212 86 236 69 250 44 253 16"
          vectorEffect="non-scaling-stroke"
        />
        {FOLHAS.map((folha) => (
          <path
            key={`${folha.x}-${folha.y}`}
            d={FOLHA}
            vectorEffect="non-scaling-stroke"
            transform={`translate(${folha.x} ${folha.y}) rotate(${folha.rotacao})`}
          />
        ))}
        <circle cx="253" cy="14" r="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}
