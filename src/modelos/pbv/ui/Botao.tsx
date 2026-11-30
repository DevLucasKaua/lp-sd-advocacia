import type { ReactNode } from "react";
import { SetaDiagonal, WhatsApp } from "@/ui/Icones";

type Props = {
  href: string;
  children: ReactNode;
  variante?: "cheio" | "contorno";
  /** WhatsApp abre em outra aba e leva o ícone; âncora interna não */
  externo?: boolean;
  className?: string;
};

/**
 * Bloco de canto arredondado como os selos das artes, na cor de acento da
 * faixa (tinta no papel, papel no grafite). No hover a placa do ícone
 * cresce e a seta gira.
 */
export function Botao({
  href,
  children,
  variante = "cheio",
  externo = true,
  className = "",
}: Props) {
  const cor =
    variante === "cheio"
      ? "bg-accent text-on-accent hover:bg-accent-hover shadow-[0_16px_32px_-18px_rgb(10_16_22/0.6)]"
      : "border border-line-2 text-hi hover:border-hi";
  return (
    <a
      href={href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex min-h-13 items-center gap-3 rounded-[14px] py-2 pr-2 pl-6 transition-[background-color,border-color,transform] duration-500 ease-dvsy hover:-translate-y-0.5 ${cor} ${className}`}
    >
      <span className="text-[0.95rem] font-semibold">{children}</span>
      <span
        aria-hidden
        className={`grid size-9 shrink-0 place-items-center rounded-[10px] transition-transform duration-500 ease-dvsy group-hover:scale-110 ${
          variante === "cheio" ? "bg-on-accent text-accent" : "bg-accent text-on-accent"
        }`}
      >
        {externo ? (
          <WhatsApp className="size-4" />
        ) : (
          <SetaDiagonal className="size-3.5 rotate-90 transition-transform duration-500 ease-dvsy group-hover:rotate-135" />
        )}
      </span>
    </a>
  );
}
