import type { CSSProperties } from "react";
import type { DadosDe } from "@/conteudo/schema";
import { Cabeca } from "../ui/Cabeca";
import { ComEnfase } from "../ui/Titulo";
import { Situacoes } from "./ParaQuem";

type Props = {
  id: string;
  dados: DadosDe<"frentes">;
  /** Seção paraQuem do conteúdo, renderizada dentro deste cartão. */
  situacoes?: { id: string; dados: DadosDe<"paraQuem"> };
};

/**
 * Frentes: cartão escuro de raio grande com a pilha sticky que encolhe (M6)
 * e, se houver, o bloco de situações. Sem fade de seção nem reveal na pilha:
 * nenhum ancestral dos cards pode ter transform ou overflow que não seja
 * visible. Os CTAs por frente ficam no JSON sem render (fiel à referência).
 */
export function Frentes({ id, dados, situacoes }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="la-cartao-escuro" data-escuro="">
      <div className="la-container">
        <Cabeca
          eyebrow={dados.eyebrow}
          idTitulo={`${id}-titulo`}
          classeTitulo="la-h2 la-frentes__titulo"
          titulo={<ComEnfase texto={dados.titulo} enfase={dados.enfase} />}
          introducao={dados.introducao}
        />
        <ol className="la-pilha" aria-label={dados.eyebrow ?? dados.titulo} data-la-pilha="">
          {dados.itens.map((item, i) => (
            <li
              key={item.rotulo}
              className="la-pilha__card la-card-frente"
              style={{ "--i": i } as CSSProperties}
            >
              <div className="la-card-frente__topo">
                <span className="la-numero" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.etiqueta ? <span className="la-rotulo">{item.etiqueta}</span> : null}
              </div>
              <hr className="la-card-frente__linha" />
              <div className="la-card__conteudo">
                <h3>{item.rotulo}</h3>
                <p>{item.descricao}</p>
              </div>
            </li>
          ))}
        </ol>
        {situacoes ? <Situacoes id={situacoes.id} dados={situacoes.dados} dentro /> : null}
      </div>
    </section>
  );
}
