import type { ReactNode } from "react";
import { Seta } from "./Icones";

type Props = {
  href: string;
  children: ReactNode;
  variante?: "primario" | "secundario";
  /** abre em nova aba (WhatsApp); o aria-label avisa e contém o texto visível */
  externo?: boolean;
  largo?: boolean;
  className?: string;
};

/** Pílula com a seta num círculo; a secundária é só contorno. */
export function Botao({
  href,
  children,
  variante = "primario",
  externo = false,
  largo = false,
  className = "",
}: Props) {
  const rotulo = typeof children === "string" ? children : undefined;
  return (
    <a
      href={href}
      className={`cs-botao cs-botao--${variante}${largo ? " cs-botao--largo" : ""} ${className}`}
      {...(externo
        ? {
            target: "_blank",
            rel: "noopener noreferrer",
            "aria-label": rotulo ? `${rotulo} (abre em nova aba)` : undefined,
          }
        : {})}
    >
      <span>{children}</span>
      {variante === "primario" ? (
        <span className="cs-botao__seta" aria-hidden>
          <Seta />
        </span>
      ) : null}
    </a>
  );
}

/** Link de texto com seta (um por item: cartões, índice). */
export function LinkSeta({
  href,
  children,
  externo = true,
}: {
  href: string;
  children: string;
  externo?: boolean;
}) {
  return (
    <a
      href={href}
      className="cs-link"
      {...(externo
        ? {
            target: "_blank",
            rel: "noopener noreferrer",
            "aria-label": `${children} (abre em nova aba)`,
          }
        : {})}
    >
      <span>{children}</span>
      <Seta />
    </a>
  );
}
