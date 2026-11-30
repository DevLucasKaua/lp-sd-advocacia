"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

type Props = {
  texto: string;
  /** atraso inicial (s), para a segunda linha vir depois da primeira */
  atraso?: number;
  /** classe de cada palavra (a prata em degradê precisa estar na palavra, não na linha) */
  classePalavra?: string;
};

/**
 * Título palavra por palavra como na referência: cada palavra mora numa
 * máscara (overflow-hidden) e sobe de 110% para 0 quando a linha entra na
 * tela, em cascata. Quem observa a tela é a linha inteira: a palavra, presa
 * fora da própria máscara, nunca "aparece" para o IntersectionObserver. Os
 * espaços entre as palavras são texto real (leitor de tela e busca leem a
 * frase inteira).
 */
export function Palavras({ texto, atraso = 0, classePalavra = "" }: Props) {
  const menosMovimento = useReducedMotion();
  const palavras = texto.split(" ");
  return (
    <motion.span
      className="inline"
      initial="oculto"
      whileInView="visivel"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={menosMovimento ? {} : { staggerChildren: 0.07, delayChildren: atraso }}
    >
      {palavras.map((p, i) => (
        <span key={`${p}-${i}`}>
          <span className="-mr-[0.12em] inline-block overflow-hidden pr-[0.12em] pb-[0.08em] align-baseline">
            <motion.span
              data-palavra
              className={`inline-block will-change-transform ${classePalavra}`}
              variants={{ oculto: { y: "110%" }, visivel: { y: "0%" } }}
              transition={menosMovimento ? { duration: 0 } : { duration: 1.1, ease: EASE }}
            >
              {p}
            </motion.span>
          </span>
          {i < palavras.length - 1 ? " " : null}
        </span>
      ))}
    </motion.span>
  );
}
