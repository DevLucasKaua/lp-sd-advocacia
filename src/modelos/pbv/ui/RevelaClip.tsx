"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

/**
 * A foto grande da referência: a moldura abre de cima para baixo com
 * clip-path (inset 0 0 100% → 0) enquanto entra na tela, e a imagem por
 * dentro, maior que a moldura (-inset 14%), desliza em parallax.
 */
export function RevelaClip({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const menosMovimento = useReducedMotion();
  const { scrollYProgress: entrada } = useScroll({
    target: ref,
    offset: ["start end", "start 0.35"],
  });
  const { scrollYProgress: passagem } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // função no meio: sem ela o framer-motion liga a uma ScrollTimeline nativa
  const e = useTransform(entrada, (v) => v);
  const p = useTransform(passagem, (v) => v);
  const fundo = useTransform(e, [0, 1], menosMovimento ? [0, 0] : [100, 0]);
  const clipPath = useTransform(fundo, (v) => `inset(0% 0% ${v}%)`);
  const y = useTransform(p, [0, 1], menosMovimento ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <motion.div
      ref={ref}
      data-clip
      className={`relative overflow-hidden ${className}`}
      style={{ clipPath }}
    >
      <motion.div className="absolute -inset-[14%] will-change-transform" style={{ y }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
