import type { ReactNode } from "react";

type Tom = "papel" | "claro" | "tinta";

type CartaoProps = {
  children: ReactNode;
  className?: string;
  como?: "div" | "article" | "li";
  /** "papel" sobre o canvas, "claro" sobre o carbon, "tinta" nas bandas escuras. */
  tom?: Tom;
};

const TONS: Record<Tom, string> = {
  papel: "border-line bg-carbon",
  claro: "border-line bg-panel",
  tinta: "border-(--color-tinta-linha) bg-(--color-tinta-2)",
};

/** Cartão reto, com fio de 1px e canto de 6px, no tom da superfície onde mora. */
export function Cartao({
  children,
  className = "",
  como: Componente = "div",
  tom = "papel",
}: CartaoProps) {
  return (
    <Componente className={`rounded-md border p-6 md:p-8 ${TONS[tom]} ${className}`}>
      {children}
    </Componente>
  );
}
