import type { ReactNode } from "react";

type SobretituloProps = {
  children: ReactNode;
  centrado?: boolean;
  className?: string;
};

/** Rótulo em caixa alta com um fio que se dissolve à direita (e à esquerda quando centrado). */
export function Sobretitulo({ children, centrado = false, className = "" }: SobretituloProps) {
  const fio = "h-px w-8 shrink-0 sm:w-11";
  return (
    <p
      className={`micro flex items-center gap-3.5 text-low ${centrado ? "justify-center" : ""} ${className}`}
    >
      {centrado ? (
        <span aria-hidden className={`${fio} bg-linear-to-l from-mid/60 to-transparent`} />
      ) : null}
      <span>{children}</span>
      <span aria-hidden className={`${fio} bg-linear-to-r from-mid/60 to-transparent`} />
    </p>
  );
}
