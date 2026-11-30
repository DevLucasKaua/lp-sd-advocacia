import type { ReactNode } from "react";

type SecaoProps = {
  id: string;
  children: ReactNode;
  /** Os blocos com foto ao lado do texto ganham 1340px em vez de 1200px. */
  largo?: boolean;
  className?: string;
};

/**
 * Toda seção da origem é canvas com um contêiner central de 1200px; o
 * espaço entre duas seções é a soma dos dois respiros (`.nd-secao`). O título
 * de cada uma é `${id}-titulo`, que é o que o `aria-labelledby` aponta.
 */
export function Secao({ id, children, largo = false, className = "" }: SecaoProps) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`nd-secao bg-canvas ${className}`}>
      <div className={`gutter mx-auto w-full ${largo ? "max-w-[1340px]" : "max-w-[1200px]"}`}>
        {children}
      </div>
    </section>
  );
}
