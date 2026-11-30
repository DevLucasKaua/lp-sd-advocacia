"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId, useState } from "react";
import { Mais } from "@/ui/Icones";
import { RevealGroup, RevealItem } from "@/ui/Reveal";

type Pergunta = { pergunta: string; resposta: string };

type AcordeaoProps = {
  itens: readonly Pergunta[];
};

/**
 * Acordeão de réguas: sem cartão, pergunta em serifa, sinal de mais que vira
 * x. Um item aberto por vez e nenhum aberto de início, como na origem. Os
 * painéis ficam no DOM o tempo todo: sem JavaScript a regra
 * `html:not(.js) [data-painel]` de globals.css abre todos.
 */
export function Acordeao({ itens }: AcordeaoProps) {
  const [aberto, setAberto] = useState<number | null>(null);
  const prefixo = useId();
  const menosMovimento = useReducedMotion();

  return (
    <RevealGroup como="ul" intervalo={0.06}>
      {itens.map((item, indice) => {
        const estaAberto = aberto === indice;
        const idBotao = `${prefixo}-botao-${indice}`;
        const idPainel = `${prefixo}-painel-${indice}`;

        return (
          <RevealItem key={item.pergunta} como="li" className="border-t border-line last:border-b">
            <h3>
              <button
                type="button"
                id={idBotao}
                aria-expanded={estaAberto}
                aria-controls={idPainel}
                onClick={() => setAberto(estaAberto ? null : indice)}
                className="group flex w-full items-center justify-between gap-4 py-5 text-left text-hi transition-colors duration-200 ease-out hover:text-mid md:py-6"
              >
                <span className="font-display text-h3">{item.pergunta}</span>
                <span className="grid size-11 shrink-0 place-items-center">
                  <Mais
                    className={`size-5 transition-transform duration-300 ease-out ${estaAberto ? "rotate-45" : "rotate-0"}`}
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
                menosMovimento ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
              }
              className="overflow-hidden"
            >
              <p className="max-w-2xl pb-6 text-body text-mid md:pb-7">{item.resposta}</p>
            </motion.div>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
