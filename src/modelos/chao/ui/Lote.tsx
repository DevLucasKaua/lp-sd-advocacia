import type { CSSProperties, ReactNode } from "react";
import type { NomeLote } from "./lotes";

type Props = {
  cor: NomeLote;
  children?: ReactNode;
  className?: string;
  /** sulcos de lavoura no pé do lote, no ângulo dado (graus) */
  sulco?: number;
  como?: "div" | "article" | "li" | "aside" | "section" | "figure";
  id?: string;
  rotulo?: string;
};

/**
 * Um bloco de cor chapada. A classe .ch-lote-<cor> (ui/EstiloLotes) pinta o
 * fundo e redefine os tokens de texto dentro dele, então o conteúdo usa as
 * mesmas classes (text-hi, text-mid, border-line) em qualquer lote.
 */
export function Lote({
  cor,
  children,
  className = "",
  sulco,
  como: Tag = "div",
  id,
  rotulo,
}: Props) {
  const estilo =
    sulco === undefined ? undefined : ({ "--ch-angulo": `${sulco}deg` } as CSSProperties);
  return (
    <Tag
      id={id}
      aria-labelledby={rotulo}
      className={`ch-lote ch-lote-${cor} ${sulco === undefined ? "" : "ch-sulco"} ${className}`}
      style={estilo}
    >
      {children}
    </Tag>
  );
}
