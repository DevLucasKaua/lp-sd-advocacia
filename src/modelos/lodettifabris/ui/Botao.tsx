import type { ReactNode } from "react";

type Variante = "escuro" | "claro";

type BotaoProps = {
  href: string;
  children: ReactNode;
  /** "escuro" sobre o canvas; "claro" sobre a banda de tinta. */
  variante?: Variante;
  className?: string;
  icone?: ReactNode;
  id?: string;
  onClick?: () => void;
};

/**
 * Retângulo de canto 2px, caixa alta, que inverte no hover (fundo some, fica
 * a borda e o texto), como o botão da origem. Todo CTA abre o WhatsApp.
 */
const VARIANTES: Record<Variante, string> = {
  escuro: "border-accent bg-accent text-on-accent hover:bg-transparent hover:text-accent",
  claro: "border-invert bg-invert text-hi hover:bg-transparent hover:text-invert",
};

export function Botao({
  href,
  children,
  variante = "escuro",
  className = "",
  icone,
  id,
  onClick,
}: BotaoProps) {
  const classes = [
    "micro inline-flex min-h-12 items-center justify-center gap-2.5 rounded-cartao border px-6 py-3",
    "max-w-full text-center text-balance transition-colors duration-300 ease-out sm:whitespace-nowrap md:px-8",
    VARIANTES[variante],
    className,
  ].join(" ");

  return (
    <a
      id={id}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={classes}
    >
      {icone}
      <span>{children}</span>
    </a>
  );
}
