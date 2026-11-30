type NumeralProps = {
  n: number;
  className?: string;
};

/** Numeral "01" em dourado queimado: decorativo, nunca em texto corrido. */
export function Numeral({ n, className = "" }: NumeralProps) {
  return (
    <span
      aria-hidden
      className={`font-sans text-[0.8125rem] leading-none tabular-nums text-(--lf-ouro) ${className}`}
    >
      {String(n).padStart(2, "0")}
    </span>
  );
}
