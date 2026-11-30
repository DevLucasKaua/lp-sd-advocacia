"use client";

import { motion, useReducedMotion } from "framer-motion";
import { palavrasDe } from "./palavras";

const EASE = [0.16, 1, 0.3, 1] as const;

type Props = {
  texto: string;
  enfase?: string;
  /** atraso inicial (s) */
  atraso?: number;
  /** margem do observador; no fim da página a margem negativa nunca dispara */
  margem?: string;
};

/**
 * Título palavra por palavra: cada palavra mora numa máscara e sobe de 110%
 * quando a frase entra na tela. Quem é observado é a frase inteira (a
 * palavra presa fora da máscara nunca "aparece" para o IntersectionObserver).
 * Os espaços são texto real: leitor de tela e busca leem a frase inteira.
 */
export function Palavras({ texto, enfase, atraso = 0, margem = "0px 0px -10% 0px" }: Props) {
  const menosMovimento = useReducedMotion();
  const palavras = palavrasDe(texto, enfase);
  return (
    <motion.span
      className="inline"
      initial="oculto"
      whileInView="visivel"
      viewport={{ once: true, margin: margem }}
      transition={menosMovimento ? {} : { staggerChildren: 0.055, delayChildren: atraso }}
    >
      {palavras.map(({ p, enfase: destaque }, i) => (
        <span key={`${p}-${i}`}>
          <span className="-mt-[0.16em] inline-block overflow-hidden pt-[0.16em] pb-[0.06em] align-bottom">
            <motion.span
              data-palavra
              className={`inline-block will-change-transform ${destaque ? "mf-enfase" : ""}`}
              variants={{ oculto: { y: "110%" }, visivel: { y: "0%" } }}
              transition={menosMovimento ? { duration: 0 } : { duration: 1, ease: EASE }}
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
