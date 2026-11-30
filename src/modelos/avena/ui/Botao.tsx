import type { ReactNode } from "react";
import { WhatsApp } from "@/ui/Icones";

type Props = {
  href: string;
  children: ReactNode;
  variante?: "primario" | "linha";
  externo?: boolean;
  className?: string;
  /** primário com WhatsApp mostra o ícone */
  whatsapp?: boolean;
};

/** Pílula da marca. Alvo de toque nunca abaixo de 48px. */
export function Botao({
  href,
  children,
  variante = "primario",
  externo = false,
  className = "",
  whatsapp = false,
}: Props) {
  const cor =
    variante === "primario"
      ? "bg-accent text-on-accent hover:bg-accent-hover border border-transparent"
      : "border border-line-2 text-hi hover:border-accent hover:bg-panel-hover/40";
  return (
    <a
      href={href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`botao-avena group inline-flex min-h-12 items-center justify-center gap-3 px-7 py-3 text-[0.95rem] font-medium tracking-[0.01em] transition-colors duration-300 ease-dvsy ${cor} ${className}`}
    >
      {whatsapp ? <WhatsApp className="size-[1.1rem] shrink-0" /> : null}
      <span>{children}</span>
      {!whatsapp ? (
        <span
          aria-hidden
          className="inline-block transition-transform duration-300 ease-dvsy group-hover:translate-x-1"
        >
          →
        </span>
      ) : null}
    </a>
  );
}
