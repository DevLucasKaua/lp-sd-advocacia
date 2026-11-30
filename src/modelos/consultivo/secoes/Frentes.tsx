import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { LinkSeta } from "../ui/Botao";
import { Cabeca } from "../ui/Cabeca";
import { atraso, doisDigitos } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"frentes"> };

/**
 * Frentes como índice editorial: número em mono, nome grande, etiqueta,
 * descrição e um link por frente, entre fios. No desktop a cabeça fica presa
 * à esquerda enquanto o índice passa.
 */
export function Frentes({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="cs-secao">
      <div className="cs-container cs-frentes__grade">
        <div className="cs-frentes__cabeca">
          <Cabeca
            id={id}
            titulo={dados.titulo}
            eyebrow={dados.eyebrow}
            enfase={dados.enfase}
            introducao={dados.introducao}
          />
        </div>
        <ol className="cs-indice">
          {dados.itens.map((item, i) => (
            <li key={item.rotulo} className="cs-indice__item" data-cs-revela="" style={atraso(i)}>
              <span className="cs-indice__n" aria-hidden>
                {doisDigitos(i)}
              </span>
              <div className="cs-indice__titulo">
                <h3 className="cs-h3">{item.rotulo}</h3>
                {item.etiqueta ? <span className="cs-etiqueta">{item.etiqueta}</span> : null}
              </div>
              <div className="cs-indice__corpo">
                <p>{item.descricao}</p>
                <LinkSeta href={linkDoCta(item.cta)}>{item.cta.rotulo}</LinkSeta>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
