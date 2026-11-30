import { inicialDoEscritorio } from "./inicial";

/**
 * Selo de cera com a inicial do escritório em baixo-relevo. Puramente
 * decorativo. A cera sai do matiz da marca (variáveis --av-selo-* de
 * ui/paleta); o contorno irregular imita a cera escorrida.
 *
 * `id` único por uso: nomeia os gradientes do SVG.
 */
export function Selo({ id, className = "" }: { id: string; className?: string }) {
  const letra = inicialDoEscritorio();
  return (
    <svg viewBox="0 0 120 120" aria-hidden focusable="false" className={className}>
      <defs>
        <radialGradient id={`${id}-cera`} cx="38%" cy="32%" r="75%">
          <stop offset="0" style={{ stopColor: "var(--av-selo-claro)" }} />
          <stop offset="0.45" style={{ stopColor: "var(--av-selo-meio)" }} />
          <stop offset="1" style={{ stopColor: "var(--av-selo-fundo)" }} />
        </radialGradient>
        <radialGradient id={`${id}-miolo`} cx="62%" cy="66%" r="70%">
          <stop offset="0" style={{ stopColor: "var(--av-selo-miolo)" }} />
          <stop offset="1" style={{ stopColor: "var(--av-selo-miolo-fundo)" }} />
        </radialGradient>
        <filter id={`${id}-sombra`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="2" dy="5" stdDeviation="4" floodColor="#000" floodOpacity="0.45" />
        </filter>
      </defs>
      <g filter={`url(#${id}-sombra)`}>
        <path
          fill={`url(#${id}-cera)`}
          d="M60 6c9 0 13 5 21 7s14 4 18 11 3 13 7 20 6 11 4 19-8 11-10 19-3 14-11 18-14 2-22 6-12 8-20 6-11-6-19-9-15-4-19-11-1-13-4-21-8-12-6-20 8-10 11-17 2-13 9-18 13-3 21-6 11-12 20-13z"
        />
        <circle cx="60" cy="60" r="33" fill={`url(#${id}-miolo)`} />
        <circle
          cx="60"
          cy="60"
          r="33"
          fill="none"
          style={{ stroke: "var(--av-selo-aro)" }}
          strokeOpacity="0.55"
          strokeWidth="1.4"
        />
        <circle
          cx="60"
          cy="60"
          r="29.5"
          fill="none"
          style={{ stroke: "var(--av-selo-sulco)" }}
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        {/* a letra em baixo-relevo: sombra escura e um fio de luz deslocado */}
        <text
          x="60.6"
          y="75.2"
          textAnchor="middle"
          fontSize="44"
          style={{ fill: "var(--av-selo-brilho)", fontFamily: "var(--font-display)" }}
          fillOpacity="0.35"
        >
          {letra}
        </text>
        <text
          x="60"
          y="74.6"
          textAnchor="middle"
          fontSize="44"
          style={{
            fill: "var(--av-selo-relevo)",
            stroke: "var(--av-selo-relevo)",
            fontFamily: "var(--font-display)",
          }}
          strokeWidth="0.7"
          fillOpacity="0.8"
        >
          {letra}
        </text>
        <ellipse cx="44" cy="30" rx="10" ry="5" fill="#ffffff" fillOpacity="0.12" />
      </g>
    </svg>
  );
}
