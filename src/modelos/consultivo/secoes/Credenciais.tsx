import type { DadosDe } from "@/conteudo/schema";
import { Cabeca } from "../ui/Cabeca";
import { atraso } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/**
 * Credenciais como ficha técnica: duas colunas de linhas entre
 * fios. Se a credencial é uma pessoa (com `oab`/`atuacao`), a linha mostra a
 * área e a OAB dela.
 */
export function Credenciais({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="cs-secao">
      <div className="cs-container">
        <Cabeca id={id} titulo={dados.titulo} lado />
        <ul className="cs-ficha">
          {dados.itens.map((item, i) => (
            <li key={item.rotulo} data-cs-revela="" style={atraso(i)}>
              <span className="cs-ficha__marca" aria-hidden />
              <div>
                <h3 className="cs-h3">{item.rotulo}</h3>
                {item.atuacao ? <p>{item.atuacao}</p> : null}
                {item.detalhe ? <p>{item.detalhe}</p> : null}
                {item.oab ? <span className="cs-rotulo cs-ficha__oab">{item.oab}</span> : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
