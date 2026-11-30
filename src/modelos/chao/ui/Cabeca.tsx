import type { ReactNode } from "react";
import { ComEnfase } from "./Enfase";
import { Reveal } from "./Revela";
import { Rotulo } from "./Rotulo";

type Props = {
  id: string;
  titulo: string;
  eyebrow?: string;
  enfase?: string;
  introducao?: string;
  extra?: ReactNode;
  className?: string;
};

/**
 * Cabeçalho de seção: título grande em Fraunces à esquerda, introdução à
 * direita alinhada ao pé do título (desktop). O rótulo só aparece quando o
 * conteúdo traz um eyebrow: o título fala sozinho.
 */
export function Cabeca({ id, titulo, eyebrow, enfase, introducao, extra, className = "" }: Props) {
  return (
    <Reveal
      como="header"
      className={`grid gap-6 md:grid-cols-12 md:items-end md:gap-8 ${className}`}
    >
      <div className="md:col-span-7">
        <Rotulo texto={eyebrow} className="mb-5" />
        <h2 id={`${id}-titulo`} className="max-w-[18ch] text-h2 text-hi">
          <ComEnfase texto={titulo} enfase={enfase} />
        </h2>
      </div>
      {introducao || extra ? (
        <div className="md:col-span-5 md:pb-1">
          {introducao ? <p className="max-w-[46ch] text-lead text-mid">{introducao}</p> : null}
          {extra}
        </div>
      ) : null}
    </Reveal>
  );
}
