import type { DadosDe } from "@/conteudo/schema";
import { atraso } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/**
 * Depoimentos: omitidos nesta página (sem conteúdo verdadeiro possível),
 * mas o tipo precisa existir. Versão mínima: citações em cards escuros, sem
 * estrelas nem nota (Provimento 205).
 */
export function Depoimentos({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="la-cartao-escuro"
      data-escuro=""
      data-la-secao=""
    >
      <div className="la-container">
        <div className="la-head">
          <h2 id={`${id}-titulo`} className="la-h2" data-la-reveal="" style={atraso(0)}>
            {dados.titulo}
          </h2>
        </div>
        <ul className="la-depoimentos">
          {dados.itens.map((item, i) => (
            <li key={item.autor} data-la-reveal="" style={atraso(i + 1)}>
              <figure className="m-0">
                <blockquote>
                  <p>{item.texto}</p>
                </blockquote>
                <figcaption className="la-legal">
                  {item.autor}
                  {item.contexto ? `, ${item.contexto}` : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
