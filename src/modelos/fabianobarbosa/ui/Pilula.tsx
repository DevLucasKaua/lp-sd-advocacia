import type { ReactNode } from "react";

type Variante = "primario" | "secundario";

type PilulaProps = {
  href: string;
  children: ReactNode;
  variante?: Variante;
  externo?: boolean;
  className?: string;
  icone?: ReactNode;
  /** Ícone depois do texto (a seta do link de rolagem). */
  iconeFim?: ReactNode;
};

const VARIANTES: Record<Variante, string> = {
  primario:
    "fb-sombra-cta bg-accent font-semibold text-on-accent hover:-translate-y-0.5 hover:bg-accent-hover active:translate-y-0",
  secundario: "border border-line-2 text-mid hover:border-hi/35 hover:text-hi",
};

/** Botão em pílula da origem: verde cheio para o WhatsApp, contorno fino para o resto. */
export function Pilula({
  href,
  children,
  variante = "primario",
  externo = false,
  className = "",
  icone,
  iconeFim,
}: PilulaProps) {
  const classes = [
    "inline-flex min-h-13 items-center justify-center gap-3 rounded-full px-7 py-3",
    "text-small transition-[background-color,border-color,color,transform,box-shadow] duration-300 ease-dvsy",
    VARIANTES[variante],
    className,
  ].join(" ");

  const alvo = externo ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <a href={href} className={classes} {...alvo}>
      {icone}
      <span>{children}</span>
      {iconeFim}
    </a>
  );
}
