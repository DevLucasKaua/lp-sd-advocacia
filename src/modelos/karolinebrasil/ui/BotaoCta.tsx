import type { ReactNode } from "react";

type Props = { href: string; children: ReactNode; className?: string };

/** Botão de conversa da origem; todo CTA do modelo abre o WhatsApp. */
export function BotaoCta({ href, children, className = "" }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`kb-cta ${className}`}>
      {children}
    </a>
  );
}
