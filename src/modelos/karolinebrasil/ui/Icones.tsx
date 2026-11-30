type Props = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function Check({ className }: Props) {
  return (
    <svg {...base} strokeWidth={2.4} className={className}>
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

export function SetaBaixo({ className }: Props) {
  return (
    <svg {...base} strokeWidth={2.2} className={className}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function SetaDiagonal({ className }: Props) {
  return (
    <svg {...base} strokeWidth={2} className={className}>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

export function Capelo({ className }: Props) {
  return (
    <svg {...base} strokeWidth={1.8} className={className}>
      <path d="M12 4 2 9l10 5 10-5-10-5z" />
      <path d="M6 11.5V16c0 1.66 2.69 3 6 3s6-1.34 6-3v-4.5" />
      <path d="M22 9v5" />
    </svg>
  );
}
