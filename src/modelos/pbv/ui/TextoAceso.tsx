"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { useRef } from "react";

type Props = {
  texto: string;
  className?: string;
  /** dentro de um título vira span em bloco (p não pode morar em h2) */
  como?: "p" | "span";
};

function Palavra({
  p,
  faixa,
  children,
  parado,
}: {
  p: MotionValue<number>;
  faixa: [number, number];
  children: string;
  parado: boolean;
}) {
  const opacity = useTransform(p, faixa, parado ? [1, 1] : [0.18, 1]);
  return (
    <motion.span data-acende style={{ opacity }}>
      {children}
    </motion.span>
  );
}

/**
 * Frase que acende palavra por palavra conforme a rolagem atravessa o bloco.
 * Nunca some: a palavra apagada fica em 18% (o leitor de tela lê tudo, e sem
 * JavaScript tudo nasce aceso).
 */
export function TextoAceso({ texto, className = "", como = "p" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const Raiz = como;
  const menosMovimento = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  // função no meio: sem ela o framer-motion liga a uma ScrollTimeline nativa
  const p = useTransform(scrollYProgress, (v) => v);
  const palavras = texto.split(" ");

  return (
    <Raiz
      ref={ref as React.RefObject<never>}
      className={como === "span" ? `block ${className}` : className}
    >
      {palavras.map((palavra, i) => {
        const inicio = i / palavras.length;
        return (
          <span key={`${palavra}-${i}`}>
            <Palavra
              p={p}
              faixa={[inicio, inicio + 1 / palavras.length]}
              parado={Boolean(menosMovimento)}
            >
              {palavra}
            </Palavra>
            {i < palavras.length - 1 ? " " : null}
          </span>
        );
      })}
    </Raiz>
  );
}
