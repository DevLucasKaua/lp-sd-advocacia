"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Amplitude do deslocamento em porcentagem da altura do elemento. */
  amplitude?: number;
  escala?: number;
  /** "topo" quando o elemento começa colado no topo da página (hero). */
  ancora?: "viewport" | "topo";
};

/** Moldura com parallax vertical. Fica parada sob prefers-reduced-motion. */
export function Parallax({
  children,
  className,
  amplitude = 6,
  escala,
  ancora = "viewport",
}: ParallaxProps) {
  const referencia = useRef<HTMLDivElement>(null);
  const menosMovimento = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: referencia,
    offset: ancora === "topo" ? ["start start", "end start"] : ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amplitude}%`, `${amplitude}%`]);
  const fator = escala ?? 1 + (amplitude * 2.4) / 100 + 0.01;
  // Congelado no mesmo valor que o HTML estático traz (progresso 0).
  const yCongelado = `-${amplitude}%`;

  return (
    <div ref={referencia} className={className}>
      <motion.div
        style={{ y: menosMovimento ? yCongelado : y, scale: fator }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
