import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { LinkSeta } from "../ui/Botao";
import { Cabeca } from "../ui/Cabeca";
import { atraso } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

/** Grade de células brancas entre fios (sem cartão flutuante), um link por célula. */
export function Diferenciais({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="cs-secao cs-secao--alt">
      <div className="cs-container">
        <Cabeca
          id={id}
          titulo={dados.titulo}
          eyebrow={dados.eyebrow}
          enfase={dados.enfase}
          introducao={dados.introducao}
          lado
        />
        <ul className="cs-cartoes">
          {dados.itens.map((item, i) => (
            <li key={item.rotulo} className="cs-cartao" data-cs-revela="" style={atraso(i)}>
              <div>
                <h3 className="cs-h3">{item.rotulo}</h3>
                <p>{item.descricao}</p>
              </div>
              <LinkSeta href={linkDoCta(item.cta)}>{item.cta.rotulo}</LinkSeta>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
