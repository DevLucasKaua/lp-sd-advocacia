import Link from "next/link";
import type { ReactNode } from "react";

type Variante = "primario" | "secundario";

type BotaoProps = {
  href: string;
  children: ReactNode;
  variante?: Variante;
  externo?: boolean;
  className?: string;
  icone?: ReactNode;
};

const VARIANTES: Record<Variante, string> = {
  primario:
    "bg-accent text-on-accent hover:bg-accent-hover active:bg-accent-hover border border-transparent",
  secundario: "border border-line-2 text-hi hover:border-accent hover:bg-panel-hover",
};

/** Retângulo de canto 6px. O alvo de toque nunca fica abaixo de 44px. */
export function Botao({
  href,
  children,
  variante = "primario",
  externo = false,
  className = "",
  icone,
}: BotaoProps) {
  const classes = [
    "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-cartao",
    "px-6 py-3 micro transition-colors duration-300 ease-dvsy",
    VARIANTES[variante],
    className,
  ].join(" ");

  const conteudo = (
    <>
      {icone}
      <span>{children}</span>
    </>
  );

  if (externo) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {conteudo}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {conteudo}
    </Link>
  );
}
