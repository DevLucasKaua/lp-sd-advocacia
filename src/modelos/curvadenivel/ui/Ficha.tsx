import type { ReactNode } from "react";

export type LinhaFicha = { chave: string; valor: ReactNode };

type Props = {
  linhas: readonly LinhaFicha[];
  className?: string;
};

/**
 * Quadro de legenda chave-valor: chave em mono à esquerda, valor em sans à
 * direita, fio de 1px entre as linhas, como a legenda de uma carta.
 */
export function Ficha({ linhas, className = "" }: Props) {
  return (
    <dl className={`border-b border-line ${className}`}>
      {linhas.map((l) => (
        <div
          key={l.chave}
          className="grid grid-cols-[minmax(7rem,34%)_1fr] items-baseline gap-4 border-t border-line py-3"
        >
          <dt className="cn-mono text-low">{l.chave}</dt>
          <dd className="text-[1.0625rem] leading-snug text-hi [overflow-wrap:anywhere]">
            {l.valor}
          </dd>
        </div>
      ))}
    </dl>
  );
}
