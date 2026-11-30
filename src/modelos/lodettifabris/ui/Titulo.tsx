import type { ReactNode } from "react";

type TituloProps = {
  id: string;
  children: ReactNode;
  centralizado?: boolean;
  className?: string;
};

/** Título de seção em serifa, caixa baixa, tracking levemente negativo. */
export function Titulo({ id, children, centralizado = false, className = "" }: TituloProps) {
  return (
    <h2
      id={id}
      className={`text-h2 tracking-[-0.005em] text-balance ${centralizado ? "text-center" : ""} ${className}`}
    >
      {children}
    </h2>
  );
}
