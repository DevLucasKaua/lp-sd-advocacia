import type { ReactNode } from "react";
import { SetaDiagonal } from "@/ui/Icones";

type Variante = "primario" | "secundario" | "fantasma";

type BotaoProps = {
  href: string;
  children: ReactNode;
  variante?: Variante;
  externo?: boolean;
  className?: string;
  /** Sem a seta diagonal, para quando o ícone vem por fora. */
  semSeta?: boolean;
  icone?: ReactNode;
};

/**
 * Pílula em caixa alta condensada com seta diagonal. O primário (tinta
 * cheia) é reservado ao contato; o secundário é contorno e o fantasma só
 * texto, para a ação de apoio ao lado de outro botão. As cores vêm dos
 * tokens semânticos, então o mesmo botão fica certo na faixa escura.
 */
const VARIANTES: Record<Variante, string> = {
  primario: "border border-hi bg-hi text-canvas hover:bg-canvas hover:text-hi",
  secundario: "border border-hi/80 text-hi hover:bg-hi hover:text-canvas",
  fantasma: "border border-transparent text-mid hover:border-line-2 hover:text-hi",
};

export function Botao({
  href,
  children,
  variante = "secundario",
  externo = false,
  className = "",
  semSeta = false,
  icone,
}: BotaoProps) {
  const classes = [
    "group inline-flex min-h-12 min-w-11 items-center justify-center gap-2 rounded-full px-6 py-3",
    "micro transition-colors duration-300 ease-dvsy",
    VARIANTES[variante],
    className,
  ].join(" ");

  return (
    <a
      href={href}
      className={classes}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {icone}
      <span>{children}</span>
      {semSeta ? null : (
        <SetaDiagonal className="size-4 shrink-0 transition-transform duration-300 ease-dvsy motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
      )}
    </a>
  );
}
