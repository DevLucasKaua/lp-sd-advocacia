"use client";

import { motion, useReducedMotion } from "framer-motion";

type Mensagem = { texto: string; autor: string; contexto?: string };

type Props = {
  mensagens: readonly Mensagem[];
  /** de que lado o balão "fala": esquerda em painel, direita no acento */
  lado?: "esquerda" | "direita";
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Os relatos chegam como mensagens: cada balão sobe e cresce do canto de onde
 * "fala", um depois do outro. Só transform: o texto nunca depende da animação
 * disparar para ser lido.
 */
export function Conversa({ mensagens, lado = "esquerda" }: Props) {
  const menosMovimento = useReducedMotion();
  const direita = lado === "direita";
  return (
    <ul aria-label="Relatos de clientes" className="flex flex-col gap-5">
      {mensagens.map((m) => (
        <motion.li
          key={m.texto.slice(0, 32)}
          className="relative"
          initial="oculto"
          whileInView="visivel"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.figure
            style={{ transformOrigin: direita ? "100% 0%" : "0% 0%" }}
            className={`rounded-[1.4rem] px-6 pt-5 pb-4 ${
              direita
                ? "rounded-tr-md bg-accent text-on-accent"
                : "rounded-tl-md border border-line bg-panel text-hi"
            }`}
            variants={{
              oculto: { y: 22, scale: 0.94 },
              visivel: {
                y: 0,
                scale: 1,
                transition: menosMovimento
                  ? { duration: 0 }
                  : { duration: 0.8, ease: EASE, delay: 0.08 },
              },
            }}
          >
            <blockquote className="text-[1.08rem] leading-relaxed">“{m.texto}”</blockquote>
            <figcaption
              className={`micro mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 ${
                direita ? "text-on-accent/70" : "text-low"
              }`}
            >
              <span>{m.autor}</span>
              {m.contexto ? (
                <>
                  <span aria-hidden className="size-1 rounded-full bg-current opacity-60" />
                  <span>{m.contexto}</span>
                </>
              ) : null}
            </figcaption>
          </motion.figure>
        </motion.li>
      ))}
    </ul>
  );
}
