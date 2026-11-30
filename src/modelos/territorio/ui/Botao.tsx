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

const VARIANTES: Record<Variante, string> = {
  cheio: "border-transparent bg-accent text-on-accent hover:bg-accent-hover",
  contorno: "border-line-2 text-hi hover:border-hi hover:bg-panel-hover",
};

/**
 * Retângulo reto, sem raio (a régua do modelo), rótulo em sans médio e a
 * seta técnica que avança no hover. 52px de altura: alvo folgado.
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
      className={`group inline-flex min-h-13 items-center justify-between gap-6 border px-5 text-[1rem] leading-tight font-medium transition-[background-color,border-color,color] duration-500 ease-dvsy ${VARIANTES[variante]} ${className}`}
    >
      <span className="inline-flex items-center gap-3">
        {icone}
        <span>{children}</span>
      </span>
      <Seta className="tr-seta size-4 shrink-0" />
    </a>
  );
}
