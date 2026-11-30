"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

/**
 * O oval desenhado à mão em volta de "O STF determinou que" (slide 4): dois
 * traços que se desenham quando a frase entra na tela.
 */
export function Oval({ children, className = "" }: Props) {
  const menosMovimento = useReducedMotion();
  const traco = (atraso: number) => ({
    initial: menosMovimento ? false : { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, margin: "0px 0px -15% 0px" },
    transition: { duration: 1.3, ease: [0.65, 0, 0.35, 1] as const, delay: atraso },
  });
  return (
    <span className={`relative inline-block px-[0.9em] py-[0.4em] ${className}`}>
      <svg
        aria-hidden
        viewBox="0 0 400 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-[4%] -inset-y-[18%] h-[136%] w-[108%] overflow-visible"
        fill="none"
      >
        <motion.path
          data-traco
          d="M206 10C120 6 22 22 12 62c-9 38 92 54 196 52 104-2 186-20 180-58C382 18 288 6 170 14"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          {...traco(0.1)}
        />
        <motion.path
          data-traco
          d="M60 30C104 18 200 14 268 20c62 6 112 20 110 42-3 30-88 44-176 44-90 0-170-14-172-40-1-14 14-26 38-34"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
          {...traco(0.45)}
        />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}
