"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * Fio vertical que enche de cima para baixo enquanto as etapas passam pela
 * tela. Nasce cheio sem JavaScript e com movimento reduzido.
 */
export function LinhaDoTempo({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const menosMovimento = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const p = useTransform(scrollYProgress, (v) => (menosMovimento ? 1 : v));
  return (
    <div ref={ref} className="relative">
      <span aria-hidden className="absolute top-2 bottom-2 left-[1.375rem] w-px bg-line" />
      <motion.span
        aria-hidden
        data-acende
        className="absolute top-2 bottom-2 left-[1.375rem] w-px origin-top bg-hi"
        style={{ scaleY: p }}
      />
      {children}
    </div>
  );
}
