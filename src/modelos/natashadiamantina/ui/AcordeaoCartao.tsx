"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId, useState } from "react";
import { Mais } from "@/ui/Icones";
import { RevealGroup, RevealItem } from "@/ui/Reveal";

type Pergunta = { pergunta: string; resposta: string };

type Props = {
  itens: readonly Pergunta[];
};

/**
 * Perguntas em cartões arredondados, cada uma com o "+" que gira e vira "x".
 * Mais de uma pode ficar aberta, como na origem. Todos os painéis ficam no
 * DOM: sem JavaScript a regra `html:not(.js) [data-painel]` abre todos.
 */
export function AcordeaoCartao({ itens }: Props) {
  const [abertos, setAbertos] = useState<ReadonlySet<number>>(() => new Set());
  const prefixo = useId();
  const menosMovimento = useReducedMotion();

  const alternar = (indice: number) =>
    setAbertos((anterior) => {
      const proximo = new Set(anterior);
      if (proximo.has(indice)) proximo.delete(indice);
      else proximo.add(indice);
      return proximo;
    });

  return (
    <RevealGroup como="ul" className="flex flex-col gap-3" intervalo={0.05}>
      {itens.map((item, indice) => {
        const estaAberto = abertos.has(indice);
        const idBotao = `${prefixo}-botao-${indice}`;
        const idPainel = `${prefixo}-painel-${indice}`;
        return (
          <RevealItem
            key={item.pergunta}
            como="li"
            className="nd-imagem border border-line bg-panel px-5 transition-colors duration-300 ease-dvsy hover:border-line-2 md:px-7"
          >
            <h3>
              <button
                type="button"
                id={idBotao}
                aria-expanded={estaAberto}
                aria-controls={idPainel}
                onClick={() => alternar(indice)}
                className="group flex min-h-14 w-full items-center justify-between gap-5 py-5 text-left transition-colors duration-300 ease-dvsy"
              >
                <span className="font-display text-h3 text-hi">{item.pergunta}</span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-carbon text-hi transition-colors duration-300 ease-dvsy group-hover:bg-line">
                  <Mais
                    className={`size-4 transition-transform duration-300 ease-dvsy ${estaAberto ? "rotate-45" : "rotate-0"}`}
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
              <p className="max-w-[62ch] pr-12 pb-6 text-body text-mid">{item.resposta}</p>
            </motion.div>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
