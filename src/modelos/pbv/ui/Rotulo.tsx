import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** número da seção em dois dígitos */
  numero?: number;
  className?: string;
};

/** Rótulo de seção: número pesado, fio de bronze e texto em caixa alta. */
export function Rotulo({ children, numero, className = "" }: Props) {
  return (
    <p className={`micro flex items-center gap-3 text-low ${className}`}>
      {numero ? (
        <span className="text-[0.95rem] font-extrabold tracking-[0.06em] text-hi">
          {String(numero).padStart(2, "0")}
        </span>
      ) : null}
      <span aria-hidden className="h-[2px] w-8 rounded-full bg-[var(--pb-bronze)]" />
      <span className="tracking-[0.2em]">{children}</span>
    </p>
  );
}
