import type { CSSProperties } from "react";
import type { DadosDe } from "@/conteudo/schema";
import { Cabeca } from "../ui/Cabeca";
import { atraso, ComEnfase } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"metodo"> };

/**
 * Como funciona: pilha sticky de cards escuros sobre o canvas claro (M6),
 * que termina no vermelho profundo, e a lista de documentos. Sem fade de
 * seção (ancestral da pilha). O CTA do JSON fica sem render: a ação vem na
 * faixa seguinte.
 */
export function Metodo({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="la-funciona">
      <div className="la-container">
        <Cabeca
          eyebrow={dados.eyebrow}
          idTitulo={`${id}-titulo`}
          classeTitulo="la-h2 la-funciona__titulo"
          titulo={<ComEnfase texto={dados.titulo} enfase={dados.enfase} />}
          introducao={dados.introducao}
        />
        <ol className="la-pilha" aria-label="Etapas do atendimento" data-la-pilha="">
          {dados.etapas.map((etapa, i) => (
            <li
              key={etapa.titulo}
              className="la-pilha__card la-card-etapa"
              data-escuro=""
              style={{ "--i": i } as CSSProperties}
            >
              <div className="la-card__conteudo">
                <h3 className="la-card-etapa__titulo">
                  <span className="la-numero" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{etapa.titulo}</span>
                </h3>
                <p>{etapa.descricao}</p>
              </div>
            </li>
          ))}
        </ol>

        {dados.documentos ? (
          <div className="la-documentos" id="documentos">
            <h3 data-la-reveal="" style={atraso(0)}>
              {dados.documentos.titulo}
            </h3>
            <ul className="la-lista">
              {dados.documentos.itens.map((item, i) => (
                <li key={item} data-la-reveal="" style={atraso(i)}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
