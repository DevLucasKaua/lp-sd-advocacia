"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Imagem } from "@/conteudo/schema";
import { Figura } from "@/ui/Figura";

/**
 * A foto do contato abre num círculo que cresce do alto quando entra na tela,
 * no lugar do "fluid reveal" em WebGL da origem. Quem observa a entrada é o
 * invólucro: o IntersectionObserver desconta o clip-path, e a foto recortada
 * em 0% nunca "entraria". Sem JavaScript, a regra
 * `html:not(.js) [data-kb-revelar]` do tokens.css mostra a foto inteira.
 */
export function FotoRevelada({ imagem }: { imagem: Imagem }) {
  const menosMovimento = useReducedMotion();
  return (
    <motion.div
      className="absolute inset-0"
      initial="fechada"
      whileInView="aberta"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div
        data-kb-revelar
        className="absolute inset-0"
        variants={{
          fechada: { clipPath: "circle(0% at 50% 28%)" },
          aberta: {
            clipPath: "circle(150% at 50% 28%)",
            transition: menosMovimento
              ? { duration: 0 }
              : { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
          },
        }}
      >
        <Figura imagem={imagem} sizes="(min-width: 768px) 555px, 100vw" className="object-top" />
      </motion.div>
    </motion.div>
  );
}
