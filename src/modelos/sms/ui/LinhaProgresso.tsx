"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

/**
 * Fio vertical que enche de acento conforme a rolagem atravessa a lista
 * (scrub). Com movimento reduzido ou sem JavaScript, o fio fica cheio.
 */
export function LinhaProgresso({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const menosMovimento = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const p = useTransform(scrollYProgress, (v) => v);
  const scaleY = useTransform(p, [0, 1], menosMovimento ? [1, 1] : [0, 1]);
  return (
    <div ref={ref} className={`relative ${className}`}>
      <div aria-hidden className="absolute top-0 bottom-0 left-0 w-px bg-line">
        <motion.div data-acende className="h-full w-px origin-top bg-accent" style={{ scaleY }} />
      </div>
      {children}
    </div>
  );
}
