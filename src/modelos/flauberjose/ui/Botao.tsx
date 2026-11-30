import type { ReactNode } from "react";

type Variante = "primario" | "secundario";
type Tom = "papel" | "tinta";

type BotaoProps = {
  href: string;
  children: ReactNode;
  variante?: Variante;
  /** "tinta" quando o botão mora numa banda escura. */
  tom?: Tom;
  externo?: boolean;
  className?: string;
  icone?: ReactNode;
};

const SECUNDARIO: Record<Tom, string> = {
  papel: "border border-hi text-hi hover:bg-hi hover:text-canvas",
  tinta:
    "border border-(--color-tinta-hi)/60 text-(--color-tinta-hi) hover:bg-(--color-tinta-hi) hover:text-(--color-tinta)",
};

/**
 * CTA em caixa alta com tracking largo e canto de 2px. Primário no vermelho
 * da marca; secundário em contorno, que inverte no hover.
 */
export function Botao({
  href,
  children,
  variante = "primario",
  tom = "papel",
  externo = false,
  className = "",
  icone,
}: BotaoProps) {
  const classes = [
    "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm px-6 py-3.5 md:px-8",
    "font-sans text-[13px] font-semibold tracking-[0.18em] uppercase",
    "transition-[background-color,color,border-color,transform] duration-300 ease-dvsy",
    variante === "primario"
      ? "border border-transparent bg-accent text-on-accent hover:-translate-y-px hover:bg-accent-hover"
      : SECUNDARIO[tom],
    className,
  ].join(" ");

  return (
    <a
      href={href}
      target={externo ? "_blank" : undefined}
      rel={externo ? "noopener noreferrer" : undefined}
      className={classes}
    >
      {icone}
      <span>{children}</span>
    </a>
  );
}
