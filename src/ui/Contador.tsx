"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type ContadorProps = {
  /** O valor final, já formatado. Vai inteiro para o HTML estático. */
  valor: string;
  sufixo?: string;
  animar?: boolean;
};

/**
 * `contagem` começa em null ("mostre o valor final"), então o primeiro render
 * do cliente devolve o mesmo texto do HTML estático e não há erro de
 * hidratação. Quem lê sem JavaScript recebe o número real.
 */
export function Contador({ valor, sufixo = "", animar = true }: ContadorProps) {
  const referencia = useRef<HTMLSpanElement>(null);
  const emVista = useInView(referencia, { once: true, amount: 0 });
  const menosMovimento = useReducedMotion();
  const [contagem, setContagem] = useState<string | null>(null);

  const alvo = Number(valor);
  const casas = valor.length;

  useEffect(() => {
    if (!animar || menosMovimento || !emVista) return;
    if (!Number.isFinite(alvo)) return;

    const controle = animate(0, alvo, {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (atual) => setContagem(String(Math.round(atual)).padStart(casas, "0")),
      onComplete: () => setContagem(null),
    });

    return () => controle.stop();
  }, [animar, menosMovimento, emVista, alvo, casas]);

  return (
    <span ref={referencia}>
      {contagem ?? valor}
      {sufixo}
    </span>
  );
}
