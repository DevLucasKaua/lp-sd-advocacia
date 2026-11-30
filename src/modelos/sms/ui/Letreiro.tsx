"use client";

import { useState } from "react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** segundos de uma volta */
  duracao?: number;
  reverso?: boolean;
  /** rótulo do conteúdo para o botão de pausa ("os relatos") */
  sobre: string;
  className?: string;
};

/**
 * Letreiro lento: duas cópias lado a lado andando meia largura. Para no
 * ponteiro, no foco de teclado e no botão (WCAG 2.2.2: o que se move por
 * mais de 5 s precisa poder parar). A segunda cópia é aria-hidden e inerte;
 * com movimento reduzido ela some e a primeira quebra em linhas.
 */
export function Letreiro({
  children,
  duracao = 90,
  reverso = false,
  sobre,
  className = "",
}: Props) {
  const [pausado, setPausado] = useState(false);
  return (
    <div data-pausado={pausado} className={`mf-pausa-hover relative ${className}`}>
      <div className="overflow-hidden">
        <div
          className={`mf-letreiro flex w-max motion-reduce:w-auto ${reverso ? "mf-letreiro-reverso" : ""}`}
          style={{ "--duracao": `${duracao}s` } as React.CSSProperties}
        >
          <div className="flex shrink-0 pl-[clamp(1.125rem,0.5rem+2.6vw,3.5rem)] motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:pr-[clamp(1.125rem,0.5rem+2.6vw,3.5rem)]">
            {children}
          </div>
          <div
            aria-hidden
            inert
            className="flex shrink-0 pl-[clamp(1.125rem,0.5rem+2.6vw,3.5rem)] motion-reduce:hidden"
          >
            {children}
          </div>
        </div>
      </div>
      <div className="gutter mt-6 flex motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPausado((p) => !p)}
          aria-pressed={pausado}
          className="mf-tecnico inline-flex min-h-11 min-w-11 items-center gap-3 border border-line-2 px-4 text-mid transition-colors duration-300 ease-dvsy hover:border-hi hover:text-hi"
        >
          <span aria-hidden className="flex gap-[3px]">
            {pausado ? (
              <span className="size-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-current" />
            ) : (
              <>
                <span className="h-2.5 w-[3px] bg-current" />
                <span className="h-2.5 w-[3px] bg-current" />
              </>
            )}
          </span>
          {pausado ? `Retomar ${sobre}` : `Pausar ${sobre}`}
        </button>
      </div>
    </div>
  );
}
