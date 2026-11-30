import type { CSSProperties } from "react";
import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "../ui/Botao";
import { Cabeca } from "../ui/Cabeca";
import { atraso, doisDigitos } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"metodo"> };

/**
 * "Como trabalhamos": a única faixa escura da página. No desktop (o Motor
 * liga data-cs-presa) o palco fica preso na tela e as etapas trocam uma por
 * vez conforme a rolagem, com o progresso à esquerda. No celular, com
 * movimento reduzido ou sem JavaScript, as etapas são uma lista comum: todo
 * o texto está sempre no HTML. A opacidade da troca mora no <li>, nunca no
 * texto.
 */
export function Metodo({ id, dados }: Props) {
  const n = dados.etapas.length;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="cs-metodo"
      data-escuro=""
      data-cs-metodo=""
      style={{ "--cs-etapas": n } as CSSProperties}
    >
      <div className="cs-metodo__trilho">
        <div className="cs-container cs-metodo__palco">
          <div className="cs-metodo__texto">
            <Cabeca
              id={id}
              titulo={dados.titulo}
              eyebrow={dados.eyebrow}
              enfase={dados.enfase}
              introducao={dados.introducao}
            />
            <ol className="cs-progresso" aria-hidden>
              {dados.etapas.map((e, i) => (
                <li key={e.titulo} data-ativa={i === 0 ? "" : undefined}>
                  <span className="cs-rotulo">{doisDigitos(i)}</span>
                  <span>{e.titulo}</span>
                </li>
              ))}
            </ol>
            <div className="cs-acoes" data-cs-revela="" style={atraso(3)}>
              <Botao href={linkDoCta(dados.cta)} externo>
                {dados.cta.rotulo}
              </Botao>
            </div>
          </div>

          <ol className="cs-etapas">
            {dados.etapas.map((e, i) => (
              <li key={e.titulo} className="cs-etapa" data-estado={i === 0 ? "ativa" : "espera"}>
                <span className="cs-etapa__n" aria-hidden>
                  {doisDigitos(i)}
                </span>
                <div>
                  <h3 className="cs-etapa__titulo">{e.titulo}</h3>
                  <p>{e.descricao}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {dados.documentos ? (
        <div className="cs-container cs-metodo__fim">
          <div className="cs-documentos" data-cs-revela="">
            <h3 className="cs-h3">{dados.documentos.titulo}</h3>
            <ul>
              {dados.documentos.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </section>
  );
}
