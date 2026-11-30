"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** caligrafia (o "obrigatória," do carrossel) ou caixa alta pesada (o "QUEM AINDA TEM DIREITO?") */
  variante?: "script" | "caixa";
  /** inclinação final em graus; o selo chega girando um pouco mais */
  inclinacao?: number;
  atraso?: number;
  className?: string;
};

/**
 * A etiqueta das artes de origem: bloco de canto arredondado, levemente torto,
 * que "cola" na página quando entra na tela (gira e assenta com mola). Só
 * transform: o texto nasce visível, sem JavaScript fica parado no lugar.
 */
export function Selo({
  children,
  variante = "script",
  inclinacao = -2,
  atraso = 0,
  className = "",
}: Props) {
  const menosMovimento = useReducedMotion();
  const fonte =
    variante === "script"
      ? "pb-script px-[0.45em] pt-[0.08em] pb-[0.16em] text-[1.18em] leading-[1.05]"
      : "px-[0.5em] py-[0.22em] font-extrabold uppercase tracking-[-0.01em] leading-[1.02]";
  return (
    <motion.span
      data-selo
      className={`pb-selo inline-block align-baseline will-change-transform ${fonte} ${className}`}
      initial={menosMovimento ? false : { rotate: inclinacao - 9, scale: 0.84 }}
      whileInView={{ rotate: inclinacao, scale: 1 }}
      style={{ rotate: inclinacao }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ type: "spring", stiffness: 170, damping: 14, mass: 0.9, delay: atraso }}
    >
      {children}
    </motion.span>
  );
}
