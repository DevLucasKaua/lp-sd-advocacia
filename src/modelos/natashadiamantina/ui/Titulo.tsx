import type { ReactNode } from "react";

/**
 * Uma palavra por título em itálico, como na origem. O conteúdo não marca
 * qual, então a última palavra recebe o destaque: é onde a frase pousa.
 */
export function comItalico(texto: string): ReactNode {
  const partes = texto.trim().split(/\s+/);
  if (partes.length < 2) return texto;
  const ultima = partes.pop();
  return (
    <>
      {partes.join(" ")} <em>{ultima}</em>
    </>
  );
}

type TituloProps = {
  children: string;
  id?: string;
  como?: "h2" | "h3";
  centrado?: boolean;
  className?: string;
};

/** Título de seção em serifa leve, caixa baixa, com a última palavra em itálico. */
export function Titulo({
  children,
  id,
  como: Componente = "h2",
  centrado = false,
  className = "",
}: TituloProps) {
  return (
    <Componente
      id={id}
      className={`text-h2 text-hi ${centrado ? "mx-auto max-w-[32ch] text-center" : "max-w-[24ch]"} ${className}`}
    >
      {comItalico(children)}
    </Componente>
  );
}
