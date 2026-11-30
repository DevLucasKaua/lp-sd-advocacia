/**
 * Ícones próprios do modelo: traço de 1.5px, viewBox 24, sem preenchimento.
 * Os de canal (WhatsApp, e-mail, Instagram, mapa) vêm de `@/ui/Icones`.
 */

type IconeProps = {
  className?: string;
};

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function Check({ className }: IconeProps) {
  return (
    <svg {...base} strokeWidth={1.9} className={className}>
      <path d="M5 12.5 9.5 17 19 7.5" />
    </svg>
  );
}

export function SetaDireita({ className }: IconeProps) {
  return (
    <svg {...base} viewBox="0 0 16 16" className={className}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function SetaCima({ className }: IconeProps) {
  return (
    <svg {...base} viewBox="0 0 16 16" className={className}>
      <path d="M8 13V3M4 7l4-4 4 4" />
    </svg>
  );
}

export function Alvo({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 4.5v2M12 17.5v2M4.5 12h2M17.5 12h2" />
    </svg>
  );
}

export function Folha({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 19c0-7.2 4.8-12 14-12 0 9.2-4.8 14-12 14H5z" />
      <path d="M5.5 18.5c2.8-4.4 6.4-7.6 11.5-10.5" />
    </svg>
  );
}

export function Pessoas({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="9.5" cy="8.5" r="3" />
      <path d="M3.8 19.5c0-3.15 2.55-5.7 5.7-5.7s5.7 2.55 5.7 5.7" />
      <path d="M17 5.9a3 3 0 0 1 0 5.7" />
      <path d="M18.3 14.4a5.7 5.7 0 0 1 1.9 4.25" />
    </svg>
  );
}

export function Camadas({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="m12 3.5 8.5 4.4-8.5 4.4-8.5-4.4 8.5-4.4z" />
      <path d="m3.5 12.3 8.5 4.4 8.5-4.4" />
      <path d="m3.5 16.5 8.5 4.4 8.5-4.4" />
    </svg>
  );
}

export function Balanca({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 3.2v17.3" />
      <path d="M7.5 20.5h9" />
      <path d="M3 7.4h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
      <path d="M2 15.2 5 7.8l3 7.4a4.1 4.1 0 0 1-6 0Z" />
      <path d="M16 15.2 19 7.8l3 7.4a4.1 4.1 0 0 1-6 0Z" />
    </svg>
  );
}

/** Ordem fixa dos ícones decorativos dos cartões, quando o item não tem um. */
export const ICONES_CICLO = [Alvo, Camadas, Pessoas, Balanca, Folha, Check];
