import type { DadosDe } from "@/conteudo/schema";
import { Cabeca } from "../ui/Cabeca";
import { Aspas } from "../ui/Icones";
import { atraso } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/** Relatos em cartões: três colunas no desktop, trilho com encaixe no celular. Sem nota nem estrelas (Provimento 205). */
export function Depoimentos({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="cs-secao cs-secao--alt">
      <div className="cs-container">
        <Cabeca id={id} titulo={dados.titulo} lado />
        <ul className="cs-relatos" aria-label={dados.titulo}>
          {dados.itens.map((item, i) => (
            <li key={item.autor + i} data-cs-revela="" style={atraso(i)}>
              <figure className="cs-relato">
                <Aspas className="cs-relato__aspas" />
                <blockquote>
                  <p>{item.texto}</p>
                </blockquote>
                <figcaption>
                  <strong>{item.autor}</strong>
                  {item.contexto ? <span className="cs-rotulo">{item.contexto}</span> : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
