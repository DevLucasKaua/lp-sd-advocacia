import type { ReactNode } from "react";
import { Fio } from "./Fio";
import { ComEnfase } from "./Enfase";
import { rotuloDaSecao } from "./indice";
import { Reveal } from "./Revela";
import { Rotulo } from "./Rotulo";

type Props = {
  id: string;
  titulo: string;
  eyebrow?: string;
  /** trecho do título na sépia de apoio */
  enfase?: string;
  /** rótulo do tipo quando nem eyebrow nem navegação nomeiam a seção */
  reserva: string;
  introducao?: string;
  extra?: ReactNode;
  className?: string;
};

/**
 * Cabeçalho de seção: um fio em curva de nível no topo, a legenda (marco +
 * rótulo em mono) na coluna estreita da esquerda e o título com a
 * introdução à direita.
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
    <Reveal como="header" className={className}>
      <Fio semente={`fio:${id}`} />
      <div className="mt-5 grid gap-6 md:grid-cols-12 md:gap-8">
        <Rotulo
          texto={rotuloDaSecao(id, eyebrow, reserva)}
          className="self-start md:col-span-4 md:mt-4 lg:col-span-3"
        />
        <div className="md:col-span-8 lg:col-span-8 lg:col-start-5">
          <h2 id={`${id}-titulo`} className="max-w-[22ch] text-h2 text-hi">
            <ComEnfase texto={titulo} enfase={enfase} />
          </h2>
          {introducao ? <p className="mt-6 max-w-[58ch] text-lead text-mid">{introducao}</p> : null}
          {extra}
        </div>
      </div>
    </Reveal>
  );
}
