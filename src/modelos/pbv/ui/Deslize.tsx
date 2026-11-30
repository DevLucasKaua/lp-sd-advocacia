"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

type Props = { children: ReactNode; className?: string; distancia?: number };

/**
 * Desloca o filho na vertical enquanto o bloco atravessa a tela: duas fotos
 * com distâncias diferentes dão profundidade sem prender a rolagem.
 */
export function Deslize({ children, className = "", distancia = 60 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const menosMovimento = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useTransform(scrollYProgress, (v) => v);
  const y = useTransform(p, [0, 1], menosMovimento ? [0, 0] : [distancia, -distancia]);
  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}
