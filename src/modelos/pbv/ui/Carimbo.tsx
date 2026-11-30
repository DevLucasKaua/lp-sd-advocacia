"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Props = {
  /** nome curto do escritório (vai em caixa alta) */
  nome: string;
  /** linha fina de baixo (a praça ou "Advocacia") */
  apoio: string;
  className?: string;
  tom?: "claro" | "escuro";
};

/** Largura útil da linha de cima dentro do oval (viewBox 260). */
const LARGURA = 196;

/**
 * O carimbo oval com o nome do escritório, como o das artes de origem. Gira
 * devagar com a rolagem; é ornamento, fica fora da árvore de acessibilidade.
 * Nome curto encolhe a fonte; nome longo é comprimido até caber no oval.
 */
export function Carimbo({ nome, apoio, className = "", tom = "escuro" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const menosMovimento = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useTransform(scrollYProgress, (v) => v);
  const rotate = useTransform(p, [0, 1], menosMovimento ? [-12, -12] : [-24, 6]);
  const tinta = tom === "escuro" ? "var(--pb-tinta)" : "var(--pb-sobre-tinta)";
  const papel = tom === "escuro" ? "var(--pb-papel-claro)" : "var(--pb-tinta)";
  const texto = nome.toUpperCase();
  // caixa alta pesada ocupa ~0,72 em de largura por letra
  const tamanho = Math.min(26, Math.max(15, LARGURA / (texto.length * 0.72)));
  const comprime = texto.length * tamanho * 0.72 > LARGURA;

  return (
    <motion.div
      ref={ref}
      aria-hidden
      data-pilha
      className={`will-change-transform ${className}`}
      style={{ rotate }}
    >
      <svg viewBox="0 0 260 120" className="h-full w-full">
        <ellipse cx="130" cy="60" rx="124" ry="54" style={{ fill: papel }} />
        <ellipse
          cx="130"
          cy="60"
          rx="124"
          ry="54"
          fill="none"
          strokeWidth="5"
          style={{ stroke: tinta }}
        />
        <ellipse
          cx="130"
          cy="60"
          rx="112"
          ry="44"
          fill="none"
          strokeWidth="1.5"
          style={{ stroke: tinta }}
        />
        <text
          x="130"
          y="58"
          textAnchor="middle"
          fontFamily="Montserrat Variable, sans-serif"
          fontWeight="800"
          fontSize={tamanho.toFixed(1)}
          {...(comprime ? { textLength: LARGURA, lengthAdjust: "spacingAndGlyphs" } : {})}
          style={{ fill: tinta }}
        >
          {texto}
        </text>
        <text
          x="130"
          y="82"
          textAnchor="middle"
          fontFamily="Montserrat Variable, sans-serif"
          fontWeight="400"
          fontSize="16"
          {...(apoio.length > 22 ? { textLength: 170, lengthAdjust: "spacingAndGlyphs" } : {})}
          style={{ fill: tinta }}
        >
          {apoio}
        </text>
      </svg>
    </motion.div>
  );
}
