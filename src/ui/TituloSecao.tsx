import type { ReactNode } from "react";

type TituloSecaoProps = {
  children: ReactNode;
  /** O h1 é exclusivo do hero, então aqui o padrão é h2. */
  como?: "h2" | "h3";
  className?: string;
  id?: string;
};

/** Título de seção. Entra direto, sem rótulo ou eyebrow acima. */
export function TituloSecao({
  children,
  como: Componente = "h2",
  className = "",
  id,
}: TituloSecaoProps) {
  return (
    <Componente id={id} className={`text-h2 uppercase tracking-[0.06em] text-hi ${className}`}>
      {children}
    </Componente>
  );
}
