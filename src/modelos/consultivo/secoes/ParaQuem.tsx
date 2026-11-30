import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "../ui/Botao";
import { Cabeca } from "../ui/Cabeca";
import { Marcador } from "../ui/Icones";
import { atraso } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/** Situações em duas colunas entre fios, com marcador na cor de apoio; fechamento e ação no fim. */
export function ParaQuem({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="cs-secao">
      <div className="cs-container">
        <Cabeca
          id={id}
          titulo={dados.titulo}
          eyebrow={dados.eyebrow}
          introducao={dados.introducao}
          lado
        />
        <ul className="cs-situacoes">
          {dados.situacoes.map((s, i) => (
            <li key={s.titulo} data-cs-revela="" style={atraso(i)}>
              <Marcador className="cs-situacoes__marca" />
              <div>
                <h3 className="cs-h3">{s.titulo}</h3>
                <p>{s.apoio}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="cs-fechamento" data-cs-revela="">
          {dados.fechamento ? <p className="cs-lead">{dados.fechamento}</p> : <span />}
          <div className="cs-acoes">
            <Botao href={linkDoCta(dados.cta)} externo>
              {dados.cta.rotulo}
            </Botao>
          </div>
        </div>
      </div>
    </section>
  );
}
