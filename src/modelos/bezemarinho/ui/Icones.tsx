/**
 * Ícones da origem (traço 2px, viewBox 24, estilo Feather). Os de frente de
 * atuação são decorativos e ciclam por índice; nenhum carrega significado
 * sozinho.
 */

type IconeProps = {
  className?: string;
};

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function Check({ className }: IconeProps) {
  return (
    <svg {...base} strokeWidth={3} className={className}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function Escudo({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

export function Premio({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  );
}

export function Coracao({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

export function Monitor({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

export function Pasta({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

export function Pessoas({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export function Documento({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}

export function Balanca({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 3v18" />
      <path d="M5 7h14" />
      <path d="M8 21h8" />
      <path d="m5 7-3 7a3.5 3.5 0 0 0 6 0L5 7Z" />
      <path d="m19 7-3 7a3.5 3.5 0 0 0 6 0l-3-7Z" />
    </svg>
  );
}

export function Globo({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

export function Telefone({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function Pino({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function SetaEsquerda({ className }: IconeProps) {
  return (
    <svg {...base} strokeWidth={2.5} className={className}>
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

export function SetaDireita({ className }: IconeProps) {
  return (
    <svg {...base} strokeWidth={2.5} className={className}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export function SetaLink({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

/** Ícones das frentes de atuação, em ciclo pelo índice do item. */
const FRENTES = [Balanca, Coracao, Pasta, Pessoas, Documento, Escudo];

export function IconeFrente({ indice, className }: IconeProps & { indice: number }) {
  const Icone = FRENTES[indice % FRENTES.length];
  return <Icone className={className} />;
}
