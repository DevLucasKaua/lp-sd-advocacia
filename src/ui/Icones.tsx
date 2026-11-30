/**
 * SVG inline, traço de 1.5px, viewBox 24. Nenhum ícone dentro de círculo
 * colorido e nenhum emoji em texto de interface.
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

export function SetaDiagonal({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function Mais({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

export function WhatsApp({ className }: IconeProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      focusable="false"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.25 8.24a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24Zm-2.7 4.2c-.14 0-.36.05-.55.26-.19.2-.72.7-.72 1.72 0 1.01.74 1.99.84 2.13.1.13 1.44 2.2 3.49 3.08.49.21.87.34 1.16.43.49.16.94.14 1.29.08.39-.06 1.21-.49 1.38-.97.17-.48.17-.89.12-.97-.05-.09-.19-.14-.39-.24-.2-.1-1.21-.6-1.4-.67-.19-.07-.32-.1-.46.1-.13.2-.52.67-.64.8-.12.14-.24.16-.44.06-.2-.1-.85-.31-1.62-1-.6-.53-1-1.19-1.12-1.39-.12-.2-.01-.31.09-.41.09-.09.2-.24.3-.36.1-.12.13-.2.2-.34.07-.13.03-.25-.02-.35-.05-.1-.45-1.11-.63-1.52-.15-.36-.31-.36-.45-.37h-.38Z" />
    </svg>
  );
}

export function Instagram({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Email({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}

export function Mapa({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 21s7-5.4 7-10.5A7 7 0 0 0 5 10.5C5 15.6 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.5" />
    </svg>
  );
}

export function Menu({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function Fechar({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

export function Aspas({ className }: IconeProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      focusable="false"
      className={className}
    >
      <path d="M9.4 5.5c-3 1.5-4.9 4.2-4.9 7.6 0 3.2 1.9 5.4 4.5 5.4 2.2 0 3.8-1.6 3.8-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8.06-1.1.17.4-1.7 1.7-3.2 3.5-4.1L9.4 5.5Zm9.3 0c-3 1.5-4.9 4.2-4.9 7.6 0 3.2 1.9 5.4 4.5 5.4 2.2 0 3.8-1.6 3.8-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8.06-1.1.17.4-1.7 1.7-3.2 3.5-4.1L18.7 5.5Z" />
    </svg>
  );
}

export function Selo({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 3l2.4 2.1 3.2-.4.6 3.1 2.8 1.6-1.4 2.9 1.4 2.9-2.8 1.6-.6 3.1-3.2-.4L12 21l-2.4-2.1-3.2.4-.6-3.1L3 14.6l1.4-2.9L3 8.8l2.8-1.6.6-3.1 3.2.4L12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
