/** Ícones do modelo: traço de 1.5px, viewBox 24, sempre decorativos. */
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

export function Seta({ className }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function Mais({ className }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

export function Pausa({ className }: { className?: string }) {
  return (
    <svg {...base} strokeWidth={2} className={className}>
      <path d="M8 5v14" />
      <path d="M16 5v14" />
    </svg>
  );
}

export function Tocar({ className }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <path d="M7 4.5v15l12-7.5-12-7.5Z" fill="currentColor" />
    </svg>
  );
}

export function Marcador({ className }: { className?: string }) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 2.6 2.5L16 9.5" />
    </svg>
  );
}

export function Aspas({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden
      focusable="false"
      className={className}
    >
      <path d="M4 26V17.6C4 10.9 7.6 6.8 13.4 6l1 2.9c-3.3.9-5 3.2-5.2 6.6H14V26H4Zm14 0V17.6C18 10.9 21.6 6.8 27.4 6l1 2.9c-3.3.9-5 3.2-5.2 6.6H28V26H18Z" />
    </svg>
  );
}

export function Linkedin({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      focusable="false"
      className={className}
    >
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.55 4.77 5.87v5.58h-4v-4.95c0-1.18-.02-2.7-1.7-2.7-1.7 0-1.96 1.28-1.96 2.61v5.04h-4v-11Z" />
    </svg>
  );
}
