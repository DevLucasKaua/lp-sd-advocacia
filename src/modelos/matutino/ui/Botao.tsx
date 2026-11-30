import type { ReactNode } from "react";
import { SetaDiagonal, WhatsApp } from "@/ui/Icones";

type Props = {
  href: string;
  children: ReactNode;
  variante?: "prata" | "contorno";
  /** WhatsApp abre em outra aba e leva o ícone; âncora interna não */
  externo?: boolean;
  className?: string;
};

/**
 * Pílula com o rótulo que diz o que acontece. A prata cheia é a ação
 * principal; o contorno é a secundária. No hover, um disco claro cresce por
 * trás do ícone e o ícone gira para a diagonal.
 */
export function Botao({
  href,
  children,
  variante = "prata",
  externo = true,
  className = "",
}: Props) {
  const cor =
    variante === "prata"
      ? "bg-accent text-on-accent hover:bg-accent-hover"
      : "border border-line-2 text-hi hover:border-hi";
  return (
    <a
      href={href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group micro inline-flex min-h-13 items-center gap-3 rounded-full py-2 pr-2 pl-6 transition-colors duration-500 ease-dvsy ${cor} ${className}`}
    >
      <span className="text-[0.78rem] tracking-[0.16em]">{children}</span>
      <span
        aria-hidden
        className={`grid size-9 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-dvsy group-hover:scale-110 ${
          variante === "prata" ? "bg-on-accent text-accent" : "bg-accent text-on-accent"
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
