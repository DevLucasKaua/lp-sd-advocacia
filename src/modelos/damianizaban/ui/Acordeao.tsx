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
 * Mesma mecânica do `@/ui/Acordeao` (um aberto por vez, aria-expanded e
 * aria-controls, painéis sempre no DOM para o fallback `html:not(.js)
 * [data-painel]`), com a pergunta em Bodoni e o "+" em círculo que se enche
 * de tinta ao abrir. A linha inteira desliza no hover.
 */
export function Acordeao({ itens }: AcordeaoProps) {
  const [aberto, setAberto] = useState<number | null>(0);
  const prefixo = useId();
  const menosMovimento = useReducedMotion();

  return (
    <RevealGroup como="ul" className="border-t border-line-2" intervalo={0.06}>
      {itens.map((item, indice) => {
        const estaAberto = aberto === indice;
        const idBotao = `${prefixo}-botao-${indice}`;
        const idPainel = `${prefixo}-painel-${indice}`;

        return (
          <RevealItem key={item.pergunta} como="li" className="border-b border-line-2">
            <h3>
              <button
                type="button"
                id={idBotao}
                aria-expanded={estaAberto}
                aria-controls={idPainel}
                onClick={() => setAberto(estaAberto ? null : indice)}
                className="group flex min-h-11 w-full items-start justify-between gap-6 py-5 text-left transition-transform duration-300 ease-out motion-safe:hover:translate-x-2"
              >
                <span className="font-display text-h3 font-semibold text-hi">{item.pergunta}</span>
                <span
                  aria-hidden
                  className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                    estaAberto
                      ? "border-accent bg-accent text-on-accent"
                      : "border-hi/40 text-hi group-hover:border-hi"
                  }`}
                >
                  <Mais
                    className={`size-4 transition-transform duration-300 ${estaAberto ? "rotate-45" : "rotate-0"}`}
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
                menosMovimento ? { duration: 0 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
              }
              className="overflow-hidden"
            >
              <p className="max-w-[68ch] pr-12 pb-6 text-mid">{item.resposta}</p>
            </motion.div>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
