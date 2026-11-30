import type { DadosDe } from "@/conteudo/schema";
import { Perguntas } from "../ui/Perguntas";
import { atraso } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"faq"> };

/**
 * Dúvidas: título à esquerda e a lista de perguntas à direita. O CTA do JSON
 * fica sem render (fiel à referência).
 */
export function Faq({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="la-faq" data-la-secao="">
      <div className="la-container la-faq__grid">
        <div>
          {dados.eyebrow ? (
            <p className="la-eyebrow" data-la-reveal="" style={atraso(0)}>
              {dados.eyebrow}
            </p>
          ) : null}
          <h2
            id={`${id}-titulo`}
            className="la-h2 la-faq__titulo"
            data-la-reveal=""
            style={atraso(1)}
          >
            {dados.titulo}
          </h2>
        </div>
        <Perguntas
          perguntas={dados.perguntas}
          atrasos={dados.perguntas.map((_, i) => atraso(i + 2))}
        />
      </div>
    </section>
  );
}
