import type { ReactNode } from "react";

type TituloSecaoProps = {
  children: ReactNode;
  id?: string;
  className?: string;
};

/** H2 padrão das seções: Bodoni semibold, sentence case, alinhado à esquerda. */
export function TituloSecao({ children, id, className = "" }: TituloSecaoProps) {
  return (
    <h2 id={id} className={`font-display text-h2 font-semibold text-hi ${className}`}>
      {children}
    </h2>
  );
}

/** Filete, losango, filete: o ornamento que abre o hero e o destaque. */
export function Ornamento({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="w-10 border-t border-hi/40" />
      <span className="inline-block size-2 rotate-45 bg-hi/80" />
      <span className="w-10 border-t border-hi/40" />
    </div>
  );
}
