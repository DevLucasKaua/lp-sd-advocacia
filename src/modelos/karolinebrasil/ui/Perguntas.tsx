"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId, useState } from "react";
import { SetaDiagonal } from "./Icones";

type Pergunta = { pergunta: string; resposta: string };

/**
 * FAQ em cartões da origem: começa com todas as respostas abertas, o primeiro
 * cartão aberto ganha a tinta creme e o botão de contorno; os outros, botão
 * cheio na cor de apoio. A seta aponta para cima aberta e gira fechada. Os
 * painéis ficam sempre no DOM (sem JavaScript, globals.css abre todos).
 */
export function Perguntas({ itens }: { itens: readonly Pergunta[] }) {
  const [abertos, setAbertos] = useState<boolean[]>(() => itens.map(() => true));
  const prefixo = useId();
  const menosMovimento = useReducedMotion();

  return (
    <ul className="flex flex-col gap-4">
      {itens.map((item, i) => {
        const aberto = abertos[i];
        const destaque = aberto && i === 0;
        const idBotao = `${prefixo}-b-${i}`;
        const idPainel = `${prefixo}-p-${i}`;
        return (
          <li
            key={item.pergunta}
            className={`rounded-lg px-6 py-6 transition-colors md:px-6 ${
              destaque
                ? "bg-(--kb-creme-tinta)"
                : "bg-panel shadow-[0_10px_25px_-20px_rgba(0,0,0,0.35)]"
            }`}
          >
            <h3>
              <button
                type="button"
                id={idBotao}
                aria-expanded={aberto}
                aria-controls={idPainel}
                onClick={() => setAbertos((a) => a.map((v, j) => (j === i ? !v : v)))}
                className="flex w-full items-center justify-between gap-6 text-left"
              >
                <span className="font-display text-[1.35rem] leading-snug text-(--kb-destaque-escuro)">
                  {item.pergunta}
                </span>
                <span
                  aria-hidden
                  className={`grid size-11 shrink-0 place-items-center rounded-lg transition-colors ${
                    destaque
                      ? "border border-(--kb-destaque) text-(--kb-destaque)"
                      : "bg-(--kb-destaque) text-white"
                  }`}
                >
                  <SetaDiagonal
                    className={`size-4 transition-transform duration-300 ${aberto ? "" : "rotate-180"}`}
                  />
                </span>
              </button>
            </h3>
            <motion.div
              id={idPainel}
              role="region"
              aria-labelledby={idBotao}
              aria-hidden={aberto ? undefined : true}
              data-painel
              initial={false}
              animate={{ height: aberto ? "auto" : 0, opacity: aberto ? 1 : 0 }}
              transition={menosMovimento ? { duration: 0 } : { duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className="max-w-[62ch] pt-4 text-body text-mid">{item.resposta}</p>
            </motion.div>
          </li>
        );
      })}
    </ul>
  );
}
