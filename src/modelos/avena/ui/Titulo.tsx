import type { ReactNode } from "react";
import { Observador } from "./Observador";
import { Etiqueta, Palavras } from "./Texto";

type Props = {
  id: string;
  titulo: string;
  eyebrow?: string;
  enfase?: string;
  className?: string;
  /** classes do h2 (tamanho, largura) */
  classeTitulo?: string;
  children?: ReactNode;
};

/** Etiqueta "// …" e título h2 entrando por máscara de palavra quando aparece. */
export function Titulo({
  id,
  titulo,
  eyebrow,
  enfase,
  className = "",
  classeTitulo = "max-w-[16ch]",
  children,
}: Props) {
  return (
    <Observador className={className}>
      {eyebrow ? <Etiqueta className="mb-6">{eyebrow}</Etiqueta> : null}
      <h2 id={id} className={`text-h2 text-hi ${classeTitulo}`}>
        <Palavras texto={titulo} enfase={enfase} />
      </h2>
      {children}
    </Observador>
  );
}
