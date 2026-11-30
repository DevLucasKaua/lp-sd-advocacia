import type { ReactNode } from "react";
import { SetaDiagonal } from "@/ui/Icones";

type LinkCtaProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/** CTA secundário em caixa alta com seta diagonal, para itens de lista. */
export function LinkCta({ href, children, className = "" }: LinkCtaProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`micro group/cta mt-6 inline-flex min-h-11 items-center gap-2 self-start text-hi underline-offset-4 transition-colors duration-200 ease-out hover:underline ${className}`}
    >
      {children}
      <SetaDiagonal className="size-4 shrink-0 transition-transform duration-200 ease-out group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
    </a>
  );
}
