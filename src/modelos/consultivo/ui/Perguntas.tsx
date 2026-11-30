"use client";

import { useState, useSyncExternalStore } from "react";
import { Mais } from "./Icones";
import { atraso } from "./secao";

type Props = { perguntas: readonly { pergunta: string; resposta: string }[] };

const nada = () => () => {};

/**
 * Perguntas em disclosure: todas fechadas no carregamento, várias abertas ao
 * mesmo tempo, altura por grid-template-rows 0fr → 1fr. Sem JavaScript o CSS
 * abre todas (e o `inert` só entra depois da hidratação).
 */
export function Perguntas({ perguntas }: Props) {
  const [abertas, setAbertas] = useState<ReadonlySet<number>>(new Set());
  const hidratado = useSyncExternalStore(
    nada,
    () => true,
    () => false,
  );

  const alternar = (i: number) =>
    setAbertas((atual) => {
      const nova = new Set(atual);
      if (nova.has(i)) nova.delete(i);
      else nova.add(i);
      return nova;
    });

  return (
    <div className="cs-perguntas">
      {perguntas.map((item, i) => {
        const aberta = abertas.has(i);
        const idPainel = `cs-duvida-${i + 1}`;
        return (
          <div key={item.pergunta} className="cs-pergunta" data-cs-revela="" style={atraso(i)}>
            <h3>
              <button
                type="button"
                className="cs-pergunta__botao"
                aria-expanded={aberta}
                aria-controls={idPainel}
                onClick={() => alternar(i)}
              >
                <span>{item.pergunta}</span>
                <span className="cs-pergunta__icone" aria-hidden>
                  <Mais />
                </span>
              </button>
            </h3>
            <div
              id={idPainel}
              className={`cs-pergunta__painel${aberta ? " is-aberto" : ""}`}
              inert={hidratado && !aberta ? true : undefined}
            >
              <div>
                <p>{item.resposta}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
