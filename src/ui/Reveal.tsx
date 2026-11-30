"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * O estado inicial vai para o HTML estático como `style="opacity:0"`. O
 * atributo `data-reveal` existe para o fallback de globals.css devolver a
 * visibilidade enquanto `<html>` não recebe a classe `js`.
 */
const DESLOCAMENTO = 28;
const DURACAO = 0.8;
const EASE = [0.22, 1, 0.36, 1] as const;

type Como = "div" | "li" | "section" | "article" | "figure" | "header" | "p";

type RevealProps = {
  children: ReactNode;
  atraso?: number;
  className?: string;
  como?: Como;
};

export function Reveal({ children, atraso = 0, className, como = "div" }: RevealProps) {
  const menosMovimento = useReducedMotion();
  const Componente = motion[como];

  return (
    <Componente
      data-reveal
      className={className}
      initial={{ opacity: 0, y: DESLOCAMENTO }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px" }}
      transition={
        menosMovimento
          ? { duration: 0, delay: 0 }
          : { duration: DURACAO, ease: EASE, delay: atraso }
      }
    >
      {children}
    </Componente>
  );
}

type GrupoProps = {
  children: ReactNode;
  className?: string;
  como?: "div" | "ul" | "ol" | "dl";
  intervalo?: number;
};

export function RevealGroup({ children, className, como = "div", intervalo = 0.08 }: GrupoProps) {
  const Componente = motion[como];

  return (
    <Componente
      className={className}
      initial="oculto"
      whileInView="visivel"
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -8% 0px" }}
      variants={{ oculto: {}, visivel: { transition: { staggerChildren: intervalo } } }}
    >
      {children}
    </Componente>
  );
}

type ItemProps = {
  children: ReactNode;
  className?: string;
  como?: "div" | "li" | "article" | "figure";
};

export function RevealItem({ children, className, como = "div" }: ItemProps) {
  const menosMovimento = useReducedMotion();
  const Componente = motion[como];

  return (
    <Componente
      data-reveal
      className={className}
      variants={{
        oculto: { opacity: 0, y: DESLOCAMENTO },
        visivel: {
          opacity: 1,
          y: 0,
          transition: menosMovimento ? { duration: 0 } : { duration: DURACAO, ease: EASE },
        },
      }}
    >
      {children}
    </Componente>
  );
}
