import { WhatsApp } from "@/ui/Icones";
import type { ReactNode } from "react";

type BotaoConversaProps = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Versão compacta em pílula, usada no cabeçalho. */
  compacto?: boolean;
};

/**
 * O botão verde de WhatsApp da origem: canto de 14px, sombra verde e leve
 * subida no hover. Texto escuro sobre o verde para o contraste passar de 4.5:1
 * (a origem usava branco).
 */
export function BotaoConversa({
  href,
  children,
  className = "",
  compacto = false,
}: BotaoConversaProps) {
  const forma = compacto
    ? "min-h-11 rounded-full px-4.5 text-[0.85rem]"
    : "min-h-13 rounded-cartao px-7 py-3.5 text-body shadow-[0_8px_24px_rgb(37_211_102/0.32)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgb(37_211_102/0.4)]";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 bg-accent font-bold text-on-accent transition-[background-color,transform,box-shadow] duration-300 ease-dvsy hover:bg-accent-hover ${forma} ${className}`}
    >
      <WhatsApp className={compacto ? "size-4 shrink-0" : "size-5 shrink-0"} />
      <span>{children}</span>
    </a>
  );
}
