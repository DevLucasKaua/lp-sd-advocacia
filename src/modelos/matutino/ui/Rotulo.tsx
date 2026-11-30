import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** número da seção em dois dígitos, em prata, antes do fio */
  numero?: number;
  className?: string;
};

/** Rótulo de seção: número, fio fino e texto em caixa alta espaçada. */
export function Rotulo({ children, numero, className = "" }: Props) {
  return (
    <p className={`micro flex items-center gap-4 text-low ${className}`}>
      {numero ? (
        <span className="font-display text-[0.8rem] tracking-[0.2em] text-hi">
          {String(numero).padStart(2, "0")}
        </span>
      ) : null}
      <span aria-hidden className="h-px w-10 bg-line-2" />
      <span>{children}</span>
    </p>
  );
}
