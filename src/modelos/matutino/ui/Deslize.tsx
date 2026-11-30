"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  distancia?: number;
  /** media query a partir da qual o deslocamento liga; sem ela, sempre ligado. */
  apartirDe?: string;
};

/**
 * Desloca o filho na vertical enquanto o bloco atravessa a tela: duas fotos
 * com distâncias diferentes dão profundidade sem prender a rolagem. Distância
 * negativa inverte o sentido (o bloco desce enquanto a página sobe).
 */
export function Deslize({ children, className = "", distancia = 60, apartirDe }: Props) {
  const [ativo, setAtivo] = useState(!apartirDe);

  useEffect(() => {
    if (!apartirDe) return;
    const consulta = window.matchMedia(apartirDe);
    const atualizar = () => setAtivo(consulta.matches);
    atualizar();
    consulta.addEventListener("change", atualizar);
    return () => consulta.removeEventListener("change", atualizar);
  }, [apartirDe]);

  if (!ativo) return <div className={className}>{children}</div>;
  return (
    <DeslizeAtivo className={className} distancia={distancia}>
      {children}
    </DeslizeAtivo>
  );
}

function DeslizeAtivo({ children, className, distancia }: Required<Omit<Props, "apartirDe">>) {
  const ref = useRef<HTMLDivElement>(null);
  const menosMovimento = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useTransform(scrollYProgress, (v) => v);
  const y = useTransform(p, [0, 1], menosMovimento ? [0, 0] : [distancia, -distancia]);
  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}
