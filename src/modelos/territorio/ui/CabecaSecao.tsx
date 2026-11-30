import type { ReactNode } from "react";
import { Reveal } from "./Revela";
import { ComEnfase } from "./Enfase";
import { rotuloDaSecao } from "./indice";
import { Rotulo } from "./Rotulo";

type Props = {
  id: string;
  titulo: string;
  eyebrow?: string;
  /** trecho do título na cor de apoio */
  enfase?: string;
  /** rótulo do tipo quando nem eyebrow nem navegação nomeiam a seção */
  reserva: string;
  introducao?: string;
  /** ação ou nota sob a introdução, na coluna da direita */
  extra?: ReactNode;
  className?: string;
};

/**
 * Cabeçalho de seção em duas colunas: à esquerda o índice técnico
 * (//02 Atuação) colado à régua; à direita o título e a introdução, em
 * coluna estreita deslocada, como nas pranchas de um escritório de
 * arquitetura.
 */
export function CabecaSecao({
  id,
  titulo,
  eyebrow,
  enfase,
  reserva,
  introducao,
  extra,
  className = "",
}: Props) {
  return (
    <Reveal
      como="header"
      className={`grid gap-6 border-t border-line pt-5 md:grid-cols-12 md:gap-8 ${className}`}
    >
      <Rotulo texto={rotuloDaSecao(id, eyebrow, reserva)} className="md:col-span-4 lg:col-span-3" />
      <div className="md:col-span-8 lg:col-span-8 lg:col-start-5">
        <h2 id={`${id}-titulo`} className="max-w-[20ch] text-h2 text-hi">
          <ComEnfase texto={titulo} enfase={enfase} />
        </h2>
        {introducao ? <p className="mt-6 max-w-[56ch] text-lead text-mid">{introducao}</p> : null}
        {extra}
      </div>
    </Reveal>
  );
}
