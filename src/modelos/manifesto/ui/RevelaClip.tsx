"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

/**
 * Foto que abre de baixo para cima por clip-path enquanto entra na tela, com
 * a imagem maior que a moldura deslizando em parallax por dentro.
 */
export function RevelaClip({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const menosMovimento = useReducedMotion();
  const { scrollYProgress: entrada } = useScroll({
    target: ref,
    offset: ["start end", "start 0.3"],
  });
  const { scrollYProgress: passagem } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const e = useTransform(entrada, (v) => v);
  const p = useTransform(passagem, (v) => v);
  const topo = useTransform(e, [0, 1], menosMovimento ? [0, 0] : [100, 0]);
  const clipPath = useTransform(topo, (v) => `inset(${v}% 0% 0% 0%)`);
  const y = useTransform(p, [0, 1], menosMovimento ? ["0%", "0%"] : ["-7%", "7%"]);

  return (
    <motion.div
      ref={ref}
      data-clip
      className={`relative overflow-hidden ${className}`}
      style={{ clipPath }}
    >
      <motion.div className="absolute -inset-[12%] will-change-transform" style={{ y }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
