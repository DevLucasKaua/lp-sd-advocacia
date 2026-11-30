"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** classes do cartão de trás (cor e cantos) */
  fundo: string;
  /** para que lado o cartão de trás escapa */
  lado?: "esquerda" | "direita";
  className?: string;
};

/**
 * Os cartões empilhados do carrossel: um segundo cartão torto atrás do
 * principal. Enquanto o bloco atravessa a tela, o de trás gira e escorrega
 * em outra velocidade, o que dá profundidade sem prender a rolagem.
 */
export function Pilha({ children, fundo, lado = "esquerda", className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const menosMovimento = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useTransform(scrollYProgress, (v) => v);
  const sinal = lado === "esquerda" ? -1 : 1;
  const rotate = useTransform(
    p,
    [0, 1],
    menosMovimento ? [sinal * 4, sinal * 4] : [sinal * 1, sinal * 8],
  );
  const x = useTransform(p, [0, 1], menosMovimento ? [0, 0] : [0, sinal * 18]);
  const y = useTransform(p, [0, 1], menosMovimento ? [0, 0] : [-14, 26]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        aria-hidden
        data-pilha
        className={`absolute inset-0 will-change-transform ${fundo}`}
        style={{ rotate, x, y }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
