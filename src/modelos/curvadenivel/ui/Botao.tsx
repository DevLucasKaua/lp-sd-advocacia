import type { ReactNode } from "react";
import { Seta } from "./Seta";

type Variante = "cheio" | "contorno";

type Props = {
  href: string;
  children: ReactNode;
  variante?: Variante;
  /** WhatsApp, e-mail e mapa abrem fora; âncoras internas não. */
  externo?: boolean;
  icone?: ReactNode;
  className?: string;
  id?: string;
  onClick?: () => void;
};

/**
 * Botão de canto quase reto (2px) e 52px de altura, com a seta que avança no
 * hover. O cheio é o acento da marca sobre o papel; sobre a mata (e no
 * noturno) vira papel tingido do acento, para nunca sumir no fundo escuro
 * (tokens.css, .cn-botao-cheio).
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
      className={`group inline-flex min-h-13 items-center justify-between gap-5 rounded-[2px] border px-5 text-[1rem] leading-tight font-semibold transition-[background-color,border-color,color] duration-500 ease-dvsy ${
        variante === "cheio" ? "cn-botao-cheio" : "cn-botao-contorno"
      } ${className}`}
    >
      <span className="inline-flex items-center gap-3">
        {icone}
        <span>{children}</span>
      </span>
      <Seta className="cn-seta size-4 shrink-0" />
    </a>
  );
}
