import type { ReactNode } from "react";

type CartaoProps = {
  children: ReactNode;
  className?: string;
  como?: "div" | "article" | "li";
  /** Cartões que não são interativos dispensam o realce de hover. */
  estatico?: boolean;
};

/** Painel com régua de 1px e canto de 6px. */
export function Cartao({
  children,
  className = "",
  como: Componente = "div",
  estatico = false,
}: CartaoProps) {
  const classes = [
    "relative rounded-cartao border border-line bg-panel",
    estatico
      ? ""
      : "transition-colors duration-500 ease-dvsy hover:border-line-2 hover:bg-panel-hover",
    className,
  ].join(" ");

  return <Componente className={classes}>{children}</Componente>;
}
