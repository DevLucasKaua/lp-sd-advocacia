"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

/**
 * O fio que liga as etapas e se preenche enquanto a seção atravessa a tela:
 * vertical no celular, horizontal a partir do md.
 */
export function Trilho({ children, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const menosMovimento = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.5"] });
  const p = useTransform(scrollYProgress, (v) => v);
  const escala = useTransform(p, [0, 1], menosMovimento ? [1, 1] : [0, 1]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <div
        aria-hidden
        className="absolute top-0 bottom-0 left-[1.35rem] w-px bg-line-2 md:top-[1.35rem] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-auto"
      >
        <motion.span
          data-pilha
          className="absolute inset-0 hidden origin-left bg-accent md:block"
          style={{ scaleX: escala }}
        />
        <motion.span
          data-pilha
          className="absolute inset-0 origin-top bg-accent md:hidden"
          style={{ scaleY: escala }}
        />
      </div>
      {children}
    </div>
  );
}
