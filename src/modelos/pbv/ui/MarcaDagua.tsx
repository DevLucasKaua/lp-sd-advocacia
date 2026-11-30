"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Props = { palavra: string; className?: string };

/**
 * A palavra em caligrafia gigante e quase apagada que atravessa o fundo das
 * artes ("decisão", "direito"). Desliza na horizontal com a rolagem.
 */
export function MarcaDagua({ palavra, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const menosMovimento = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useTransform(scrollYProgress, (v) => v);
  const x = useTransform(p, [0, 1], menosMovimento ? ["0%", "0%"] : ["8%", "-14%"]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none overflow-hidden select-none ${className}`}
    >
      <motion.span
        data-pilha
        className="pb-script block text-[clamp(7rem,4rem+16vw,20rem)] leading-none whitespace-nowrap will-change-transform"
        style={{ x }}
      >
        {palavra}
      </motion.span>
    </div>
  );
}
