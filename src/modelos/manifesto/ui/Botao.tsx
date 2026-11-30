import type { ReactNode } from "react";
import { SetaDiagonal, WhatsApp } from "@/ui/Icones";

type Props = {
  href: string;
  children: ReactNode;
  variante?: "cheio" | "contorno";
  /** WhatsApp abre em outra aba e leva o ícone; âncora interna leva a seta */
  externo?: boolean;
  className?: string;
};

/**
 * Botão retangular de canto vivo, rótulo na voz expandida. No hover, um
 * bloco claro sobe por trás do rótulo (só transform) e o ícone avança.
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
      ? "bg-accent text-on-accent"
      : "border border-line-2 text-hi hover:border-hi";
  return (
    <a
      href={href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group relative isolate inline-flex min-h-14 items-center gap-4 overflow-hidden px-6 py-3 transition-colors duration-500 ease-dvsy ${cor} ${className}`}
    >
      <span
        aria-hidden
        className={`absolute inset-0 -z-10 translate-y-full transition-transform duration-500 ease-dvsy group-hover:translate-y-0 ${
          variante === "cheio" ? "bg-accent-hover" : "bg-panel"
        }`}
      />
      <span className="mf-tecnico text-[0.8rem]">{children}</span>
      <span
        aria-hidden
        className="transition-transform duration-500 ease-dvsy group-hover:translate-x-1"
      >
        {externo ? (
          <WhatsApp className="size-4" />
        ) : (
          <SetaDiagonal className="size-3.5 rotate-90" />
        )}
      </span>
    </a>
  );
}
