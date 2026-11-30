import type { ReactNode } from "react";

export type LinhaFicha = { chave: string; valor: ReactNode };

type Props = {
  linhas: readonly LinhaFicha[];
  className?: string;
};

/**
 * Tabela chave-valor da ficha técnica: chave em mono caixa alta à
 * esquerda, valor em sans à direita, régua de 1px entre as linhas.
 */
export function Ficha({ linhas, className = "" }: Props) {
  return (
    <dl className={`tr-ficha ${className}`}>
      {linhas.map((l) => (
        <div key={l.chave}>
          <dt className="tr-mono text-low">{l.chave}</dt>
          <dd className="text-[1.0625rem] leading-snug text-hi">{l.valor}</dd>
        </div>
      ))}
    </dl>
  );
}
