"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = { className?: string; atraso?: number };

/* As três listras diagonais do monograma, em traço: crescem de baixo para
   cima quando entram na tela. Ornamento puro (aria-hidden). */
const LISTRAS = ["M40 300 L118 20", "M78 300 L156 20", "M116 300 L194 20"];

export function Listras({ className = "", atraso = 0 }: Props) {
  const menosMovimento = useReducedMotion();
  return (
    <svg
      aria-hidden
      viewBox="0 0 240 320"
      fill="none"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      {LISTRAS.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke="currentColor"
          strokeWidth={i === 1 ? 10 : 4}
          strokeLinecap="square"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={
            menosMovimento
              ? { duration: 0 }
              : { duration: 1.6, delay: atraso + i * 0.18, ease: [0.65, 0, 0.35, 1] }
          }
        />
      ))}
    </svg>
  );
}
