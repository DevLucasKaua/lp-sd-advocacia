import type { ReactNode } from "react";
import { SetaDireita } from "./Icones";

type Variante = "primario" | "secundario" | "link";

type PilulaProps = {
  href: string;
  children: ReactNode;
  variante?: Variante;
  /** Sobre a faixa escura (bg-hi): inverte as cores. */
  invertido?: boolean;
  className?: string;
  icone?: ReactNode;
};

const BASE =
  "inline-flex items-center justify-center gap-2 text-center font-sans text-[13px] font-medium uppercase leading-tight tracking-[0.08em] transition-[color,background-color,border-color,filter] duration-300 ease-dvsy active:translate-y-px sm:text-[14px] sm:tracking-[0.11em]";

const PILULA = "min-h-12 rounded-full px-6 py-3 sm:px-7";

const VARIANTES: Record<Variante, string> = {
  primario: `${PILULA} bg-accent text-on-accent hover:bg-accent-hover`,
  secundario: `${PILULA} border border-hi text-hi hover:bg-carbon`,
  link: "min-h-11 text-left text-[12px] text-hi hover:text-mid",
};

const INVERTIDAS: Record<Variante, string> = {
  primario: `${PILULA} bg-canvas text-hi hover:bg-panel`,
  secundario: `${PILULA} border border-canvas text-canvas hover:bg-canvas/10`,
  link: "min-h-11 text-left text-[12px] text-canvas",
};

/**
 * Os três botões da origem: pílula cheia, pílula com borda e link em caixa
 * alta com seta fina. Sempre abre o WhatsApp em nova aba; o alvo nunca fica
 * abaixo de 44px.
 */
export function Pilula({
  href,
  children,
  variante = "primario",
  invertido = false,
  className = "",
  icone,
}: PilulaProps) {
  const classes = [BASE, (invertido ? INVERTIDAS : VARIANTES)[variante], className].join(" ");
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {icone}
      <span>{children}</span>
      {variante === "link" ? <SetaDireita className="size-3.5 shrink-0" /> : null}
    </a>
  );
}
