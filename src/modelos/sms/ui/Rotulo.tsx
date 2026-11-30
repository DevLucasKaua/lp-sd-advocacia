import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** posição da seção depois do hero, em dois dígitos */
  numero?: number;
  className?: string;
};

/** Índice técnico da seção: "(03)" e o rótulo do menu, na voz expandida. */
export function Rotulo({ children, numero, className = "" }: Props) {
  return (
    <p className={`mf-tecnico flex items-center gap-3 self-start text-low ${className}`}>
      {numero ? (
        <span className="text-[color:var(--mf-apoio)]">({String(numero).padStart(2, "0")})</span>
      ) : null}
      <span>{children}</span>
    </p>
  );
}
