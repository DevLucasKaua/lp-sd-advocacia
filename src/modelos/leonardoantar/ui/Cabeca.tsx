import type { ReactNode } from "react";
import { atraso } from "./Titulo";

type Props = {
  eyebrow?: string;
  titulo: ReactNode;
  idTitulo: string;
  /** h2 para seção; h3 para bloco dentro de seção. */
  nivel?: "h2" | "h3";
  classeTitulo?: string;
  introducao?: string;
};

/**
 * Cabeçalho de seção da referência: eyebrow e título à esquerda, parágrafo
 * curto à direita alinhado pela base. Itens 0 a 2 do stagger (M2).
 */
export function Cabeca({
  eyebrow,
  titulo,
  idTitulo,
  nivel = "h2",
  classeTitulo = "la-h2",
  introducao,
}: Props) {
  const Titulo = nivel;
  return (
    <div className="la-head">
      <div>
        {eyebrow ? (
          <p className="la-eyebrow" data-la-reveal="" style={atraso(0)}>
            {eyebrow}
          </p>
        ) : null}
        <Titulo id={idTitulo} className={classeTitulo} data-la-reveal="" style={atraso(1)}>
          {titulo}
        </Titulo>
      </div>
      {introducao ? (
        <p className="la-head__intro" data-la-reveal="" style={atraso(2)}>
          {introducao}
        </p>
      ) : null}
    </div>
  );
}
