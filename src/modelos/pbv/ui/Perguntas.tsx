"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId, useState } from "react";
import { Mais } from "@/ui/Icones";
import { RevealGroup, RevealItem } from "@/ui/Reveal";

type Pergunta = { pergunta: string; resposta: string };

type PerguntasProps = {
  itens: readonly Pergunta[];
};

/**
 * Todos os painéis ficam no DOM o tempo todo: sem JavaScript a regra
 * `html:not(.js) [data-painel]` de globals.css abre todos. O painel fechado sai
 * da árvore de acessibilidade por aria-hidden; dentro dele não há nada focável.
 */
export function Perguntas({ itens }: PerguntasProps) {
  const [aberto, setAberto] = useState<number | null>(0);
  const prefixo = useId();
  const menosMovimento = useReducedMotion();

  return (
    <RevealGroup como="ul" className="border-t border-line" intervalo={0.06}>
      {itens.map((item, indice) => {
        const estaAberto = aberto === indice;
        const idBotao = `${prefixo}-botao-${indice}`;
        const idPainel = `${prefixo}-painel-${indice}`;

        return (
          <RevealItem key={item.pergunta} como="li" className="border-b border-line">
            <h3>
              <button
                type="button"
                id={idBotao}
                aria-expanded={estaAberto}
                aria-controls={idPainel}
                onClick={() => setAberto(estaAberto ? null : indice)}
                className="group flex w-full items-start justify-between gap-6 py-7 text-left transition-colors duration-300 ease-dvsy hover:text-hi"
              >
                <span className="font-display text-[clamp(1.15rem,1rem+0.6vw,1.45rem)] leading-snug font-semibold text-hi transition-transform duration-500 ease-dvsy group-hover:translate-x-1.5">
                  {item.pergunta}
                </span>
                <span className="grid size-11 shrink-0 place-items-center rounded-[12px] border border-line-2 text-hi transition-[border-color,background-color] duration-400 ease-dvsy group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                  <Mais
                    className={`size-4 transition-transform duration-400 ease-dvsy ${estaAberto ? "rotate-45" : "rotate-0"}`}
                  />
                </span>
              </button>
            </h3>

            <motion.div
              id={idPainel}
              role="region"
              aria-labelledby={idBotao}
              aria-hidden={estaAberto ? undefined : true}
              data-painel
              initial={false}
              animate={{ height: estaAberto ? "auto" : 0, opacity: estaAberto ? 1 : 0 }}
              transition={
                menosMovimento ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
              }
              className="overflow-hidden"
            >
              <p className="max-w-[68ch] pr-14 pb-7 font-light text-mid">{item.resposta}</p>
            </motion.div>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
