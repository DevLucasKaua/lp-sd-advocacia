/**
 * Ícones só deste modelo: traço de 1.5px, viewBox 24, mesmo padrão de
 * `@/ui/Icones`. O losango é o ornamento recorrente do layout (separador de
 * itens, marcador de lista, centro do filete do hero).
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

export function Losango({ className = "size-2" }: IconeProps) {
  return <span aria-hidden className={`inline-block shrink-0 rotate-45 bg-current ${className}`} />;
}

export function Balao({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H9l-4 4v-4h.5A1.5 1.5 0 0 1 4 14.5v-9z" />
    </svg>
  );
}

export function Lupa({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5 20 20" />
    </svg>
  );
}

export function Bussola({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2z" />
    </svg>
  );
}

export function Documento({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M7 3h7l4 4v14H7Z" />
      <path d="M14 3v4h4" />
      <path d="M9.5 12.5h5" />
      <path d="M9.5 16h5" />
    </svg>
  );
}

export function Carimbo({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6 3h9l3 3v15H6Z" />
      <path d="M15 3v3h3" />
      <circle cx="12" cy="14" r="3" />
      <path d="m10.5 16.3-.7 3.2 2.2-1.2 2.2 1.2-.7-3.2" />
    </svg>
  );
}
