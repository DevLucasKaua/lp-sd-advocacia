type Tom = "papel" | "tinta";

type MarcadorProps = {
  tom?: Tom;
  className?: string;
};

const CORES: Record<Tom, string> = {
  papel: "border-line-2 text-hi",
  tinta: "border-(--color-tinta-mid) text-(--color-tinta-hi)",
};

/** Círculo fino com um traço de confirmação; abre itens de lista e cartões. */
export function Marcador({ tom = "papel", className = "" }: MarcadorProps) {
  return (
    <span
      aria-hidden
      className={`grid size-7 shrink-0 place-items-center rounded-full border ${CORES[tom]} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
      >
        <path d="m5 12.5 4.5 4.5L19 7" />
      </svg>
    </span>
  );
}
