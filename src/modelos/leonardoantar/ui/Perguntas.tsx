"use client";

import { useState, type CSSProperties } from "react";
import { useHidratado } from "./useHidratado";

type Props = {
  perguntas: readonly { pergunta: string; resposta: string }[];
  /** atrasos de reveal já calculados no servidor, um por item */
  atrasos: readonly CSSProperties[];
};

/**
 * Perguntas em disclosure (M9): todas fechadas no carregamento, várias
 * abertas ao mesmo tempo. A altura anima por grid-template-rows 0fr → 1fr.
 * Sem JavaScript, o CSS abre todas.
 */
export function Perguntas({ perguntas, atrasos }: Props) {
  const [abertas, setAbertas] = useState<ReadonlySet<number>>(new Set());
  const hidratado = useHidratado();

  const alternar = (i: number) =>
    setAbertas((atual) => {
      const nova = new Set(atual);
      if (nova.has(i)) nova.delete(i);
      else nova.add(i);
      return nova;
    });

  return (
    <div>
      {perguntas.map((item, i) => {
        const aberta = abertas.has(i);
        const idPainel = `duvida-${i + 1}`;
        return (
          <div key={item.pergunta} className="la-faq__item" data-la-reveal="" style={atrasos[i]}>
            <h3>
              <button
                type="button"
                className="la-faq__botao"
                aria-expanded={aberta}
                aria-controls={idPainel}
                onClick={() => alternar(i)}
              >
                <span>{item.pergunta}</span>
                <span className="la-faq__icone" aria-hidden>
                  +
                </span>
              </button>
            </h3>
            <div
              id={idPainel}
              className={`la-faq__painel${aberta ? " is-aberto" : ""}`}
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
