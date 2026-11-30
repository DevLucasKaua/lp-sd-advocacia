/** Ícones que só este modelo usa; os demais vêm de @/ui/Icones. */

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

export function SetaBaixo({ className }: IconeProps) {
  return (
    <svg {...base} className={className}>
      <path d="M19.5 8.25 12 15.75 4.5 8.25" />
    </svg>
  );
}
