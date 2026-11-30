import type { ReactNode } from "react";

type SecaoProps = {
  id: string;
  children: ReactNode;
  /** "faixa" é a banda mais clara com régua em cima e embaixo, alternada na origem. */
  variante?: "lisa" | "faixa";
  className?: string;
  /** Largura do miolo: a origem usa 1280px na maioria e 896px nos blocos centrados. */
  largura?: "larga" | "estreita";
};

/**
 * Moldura comum das seções: `aria-labelledby` aponta para `${id}-titulo`, que
 * cada seção renderiza no próprio h2.
 */
export function Secao({
  id,
  children,
  variante = "lisa",
  className = "",
  largura = "larga",
}: SecaoProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={`relative py-16 sm:py-20 lg:py-24 ${
        variante === "faixa" ? "border-y border-line bg-carbon" : ""
      } ${className}`}
    >
      <div
        className={`gutter relative mx-auto w-full ${largura === "estreita" ? "max-w-4xl" : "max-w-7xl"}`}
      >
        {children}
      </div>
    </section>
  );
}
