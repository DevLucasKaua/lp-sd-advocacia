import type { CSSProperties } from "react";
import type { DadosDe } from "@/conteudo/schema";
import { Cabeca } from "../ui/Cabeca";
import { atraso } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"numeros"> };

/**
 * Números grandes entre fios, com contagem (ui/Motor.tsx) quando entram na
 * tela. O HTML já sai com o valor final; a reserva fantasma segura a largura
 * durante a contagem e o leitor de tela recebe o número inteiro.
 */
export function Numeros({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="cs-secao">
      <div className="cs-container">
        <Cabeca id={id} titulo={dados.titulo} lado />
        <dl
          className="cs-numeros__grade"
          style={{ "--cs-colunas": dados.itens.length } as CSSProperties}
        >
          {dados.itens.map((item, i) => (
            <div key={item.rotulo} className="cs-numero" data-cs-revela="" style={atraso(i)}>
              <dt className="cs-rotulo">{item.rotulo}</dt>
              <dd>
                <span className="cs-conta" aria-hidden>
                  <span className="cs-conta__fantasma">
                    {item.valor}
                    {item.sufixo}
                  </span>
                  <span>
                    <span data-cs-conta={item.animar ? item.valor : undefined}>{item.valor}</span>
                    {item.sufixo ? <span className="cs-numero__sufixo">{item.sufixo}</span> : null}
                  </span>
                </span>
                <span className="cs-sr">
                  {item.valor}
                  {item.sufixo}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
