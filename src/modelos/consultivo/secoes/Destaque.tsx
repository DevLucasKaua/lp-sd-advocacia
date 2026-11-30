import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "../ui/Botao";
import { ComEnfase } from "../ui/Cabeca";
import { Foto } from "../ui/Foto";
import { atraso } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"destaque"> };

/**
 * A frase do escritório em tipo grande, com a ênfase na cor da marca; ao
 * lado, a primeira foto de apoio (quando existe) num recorte vertical.
 */
export function Destaque({ id, dados }: Props) {
  const foto = conteudo.imagens.apoio[0];
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="cs-secao">
      <div className={`cs-container cs-destaque__grade${foto ? " cs-destaque__grade--foto" : ""}`}>
        <div>
          <h2
            id={`${id}-titulo`}
            className="cs-destaque__frase"
            data-cs-revela=""
            style={atraso(1)}
          >
            <ComEnfase texto={dados.frase} enfase={dados.enfase} />
          </h2>
          <div className="cs-destaque__base" data-cs-revela="" style={atraso(2)}>
            {dados.apoio ? <p className="cs-lead">{dados.apoio}</p> : <span />}
            <div className="cs-acoes">
              {dados.chamada ? (
                <p className="cs-chamada">
                  <span className="cs-rotulo">{dados.chamada.kicker}</span>
                  <strong>{dados.chamada.valor}</strong>
                </p>
              ) : null}
              <Botao href={linkDoCta(dados.cta)} externo>
                {dados.cta.rotulo}
              </Botao>
            </div>
          </div>
          {dados.fatos?.length ? (
            <dl className="cs-fatos" data-cs-revela="" style={atraso(3)}>
              {dados.fatos.map((f) => (
                <div key={f.valor}>
                  <dt className="cs-rotulo">{f.rotulo ?? ""}</dt>
                  <dd>{f.valor}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
        {foto ? (
          <figure className="cs-destaque__foto" data-cs-revela="" style={atraso(2)}>
            <Foto imagem={foto} sizes="(min-width: 1024px) 30vw, 100vw" />
          </figure>
        ) : null}
      </div>
    </section>
  );
}
