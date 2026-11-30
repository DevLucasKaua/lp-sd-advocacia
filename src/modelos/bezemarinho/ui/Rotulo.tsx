import type { ReactNode } from "react";

type RotuloProps = {
  children: ReactNode;
  /** Sobre as faixas de ameixa o rótulo sai em champanhe. */
  escuro?: boolean;
  className?: string;
};

/** Pílula em caixa alta acima dos títulos de seção (section__badge da origem). */
export function Rotulo({ children, escuro = false, className = "" }: RotuloProps) {
  const cor = escuro
    ? "border-(--bm-champagne)/25 bg-(--bm-champagne)/12 text-(--bm-champagne)"
    : "border-hi/15 bg-hi/8 text-hi";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[0.775rem] font-bold tracking-[0.1em] uppercase ${cor} ${className}`}
    >
      {children}
    </span>
  );
}
