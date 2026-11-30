"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";

type Props = { children: ReactNode; className?: string; forca?: number };

/**
 * O botão segue o ponteiro alguns pixels quando ele passa por perto, e volta
 * com mola ao sair. Só em ponteiro fino: no toque não há "perto".
 */
export function Magnetico({ children, className = "", forca = 0.28 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const menosMovimento = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const my = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: mx, y: my }}
      onPointerMove={(e) => {
        if (menosMovimento || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * forca);
        y.set((e.clientY - (r.top + r.height / 2)) * forca);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
