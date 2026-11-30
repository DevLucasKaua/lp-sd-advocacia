import type { ReactNode } from "react";

type PainelProps = {
  children: ReactNode;
  className?: string;
  como?: "div" | "article" | "li";
  /** Cartões sem ação dispensam o realce e o leve levantar no hover. */
  estatico?: boolean;
};

/** Cartão de vidro fino da origem: régua a 7 % e degradê quase imperceptível. */
export function Painel({
  children,
  className = "",
  como: Componente = "div",
  estatico = false,
}: PainelProps) {
  const classes = [
    "relative rounded-cartao border border-line bg-linear-160 from-hi/4 to-hi/[0.01]",
    estatico
      ? ""
      : "transition-[border-color,transform,background-color] duration-500 ease-dvsy hover:-translate-y-1 hover:border-line-2 hover:from-hi/6",
    className,
  ].join(" ");

  return <Componente className={classes}>{children}</Componente>;
}
