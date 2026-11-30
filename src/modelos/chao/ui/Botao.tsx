import type { ReactNode } from "react";
import { Seta } from "./Seta";

type Props = {
  href: string;
  children: ReactNode;
  variante?: "cheio" | "contorno";
  /** WhatsApp, e-mail e mapa abrem fora; âncoras internas não. */
  externo?: boolean;
  icone?: ReactNode;
  className?: string;
  id?: string;
  onClick?: () => void;
};

/**
 * Botão reto, sem raio, como a borda de um lote. O cheio usa a cor que o
 * lote em volta escolheu para se destacar (ui/lotes); fora de lote, o acento
 * da marca. 52px de altura, seta que avança no hover.
 */
export function Botao({
  href,
  children,
  variante = "cheio",
  externo = true,
  icone,
  className = "",
  id,
  onClick,
}: Props) {
  return (
    <a
      id={id}
      href={href}
      onClick={onClick}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-13 items-center justify-between gap-5 px-5 text-[1rem] leading-tight font-semibold ${
        variante === "cheio" ? "ch-botao" : "ch-botao-contorno"
      } ${className}`}
    >
      <span className="inline-flex items-center gap-3">
        {icone}
        <span>{children}</span>
      </span>
      <Seta className="size-4 shrink-0" />
    </a>
  );
}
