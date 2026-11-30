"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { useRef } from "react";
import { palavrasDe } from "./palavras";

type Props = {
  texto: string;
  enfase?: string;
  className?: string;
  como?: "p" | "h2";
  id?: string;
  /** opacidade da palavra apagada: alta o bastante para o texto apagado
      ainda passar 3:1 (texto grande) no fundo onde está */
  piso?: number;
};

function Palavra({
  p,
  faixa,
  children,
  parado,
  destaque,
  piso,
}: {
  p: MotionValue<number>;
  faixa: [number, number];
  children: string;
  parado: boolean;
  destaque: boolean;
  piso: number;
}) {
  const opacity = useTransform(p, faixa, parado ? [1, 1] : [piso, 1]);
  return (
    <motion.span data-acende className={destaque ? "mf-enfase" : undefined} style={{ opacity }}>
      {children}
    </motion.span>
  );
}

/**
 * Texto-chave que acende palavra por palavra enquanto a rolagem atravessa o
 * bloco (scrub, sem easing). Nunca some: a palavra apagada fica no piso (40%
 * por padrão, o bastante para 3:1 em texto grande), o
 * leitor de tela lê tudo e, sem JavaScript, tudo nasce aceso.
 */
export function Acende({ texto, enfase, className = "", como = "p", id, piso = 0.4 }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);
  const menosMovimento = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "end 0.5"] });
  // função no meio: sem ela o framer-motion liga a uma ScrollTimeline nativa
  // que ignora os offsets (texto parado a meia opacidade)
  const p = useTransform(scrollYProgress, (v) => v);
  const palavras = palavrasDe(texto, enfase);
  const Tag = como;

  return (
    <Tag ref={ref} id={id} className={className}>
      {palavras.map(({ p: palavra, enfase: destaque }, i) => {
        const inicio = i / palavras.length;
        return (
          <span key={`${palavra}-${i}`}>
            <Palavra
              p={p}
              faixa={[inicio, Math.min(1, inicio + 1.6 / palavras.length)]}
              parado={Boolean(menosMovimento)}
              destaque={destaque}
              piso={piso}
            >
              {palavra}
            </Palavra>
            {i < palavras.length - 1 ? " " : null}
          </span>
        );
      })}
    </Tag>
  );
}
