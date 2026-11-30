import type { ReactNode } from "react";
import { atraso } from "./secao";

/**
 * Trecho em ênfase dentro de <em> (cor da marca, sem itálico). O schema
 * garante que a ênfase está no texto; se não estiver, sai o texto inteiro.
 */
export function ComEnfase({ texto, enfase }: { texto: string; enfase?: string }): ReactNode {
  if (!enfase) return texto;
  const i = texto.indexOf(enfase);
  if (i < 0) return texto;
  return (
    <>
      {texto.slice(0, i)}
      <em>{enfase}</em>
      {texto.slice(i + enfase.length)}
    </>
  );
}

type Props = {
  id: string;
  titulo: string;
  eyebrow?: string;
  enfase?: string;
  introducao?: string;
  /** índice à esquerda e título à direita (desktop); sem ele, tudo empilhado */
  lado?: boolean;
};

/** Cabeça de seção: sinal opcional (eyebrow), título grande e intro opcional. */
export function Cabeca({ id, titulo, eyebrow, enfase, introducao, lado = false }: Props) {
  return (
    <header className={`cs-cabeca${lado ? " cs-cabeca--lado" : ""}`}>
      {eyebrow ? (
        <p className="cs-sinal" data-cs-revela="" style={atraso(0)}>
          {eyebrow}
        </p>
      ) : (
        <span aria-hidden />
      )}
      <div className="cs-cabeca__texto">
        <h2 id={`${id}-titulo`} className="cs-h2" data-cs-revela="" style={atraso(1)}>
          <ComEnfase texto={titulo} enfase={enfase} />
        </h2>
        {introducao ? (
          <p className="cs-lead" data-cs-revela="" style={atraso(2)}>
            {introducao}
          </p>
        ) : null}
      </div>
    </header>
  );
}
