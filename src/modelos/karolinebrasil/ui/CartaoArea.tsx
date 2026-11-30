"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId, useState } from "react";

type Props = {
  titulo: string;
  descricao: string;
  href: string;
  rotuloCta: string;
  larga?: boolean;
  className?: string;
};

/**
 * Cartão de área da origem: título grande, "+" num círculo de fio e a
 * descrição cortada em três linhas; aberto, mostra o texto inteiro e o link
 * de conversa. O painel fica sempre no DOM: sem JavaScript a regra
 * `html:not(.js) [data-painel]` de globals.css o abre.
 */
export function CartaoArea({
  titulo,
  descricao,
  href,
  rotuloCta,
  larga = false,
  className = "",
}: Props) {
  const [aberto, setAberto] = useState(false);
  const menosMovimento = useReducedMotion();
  const prefixo = useId();
  const idPainel = `${prefixo}-painel`;

  return (
    <article
      className={`flex h-full flex-col rounded-lg border border-line/70 bg-panel p-7 transition-[border-color,transform] duration-300 motion-safe:hover:-translate-y-1 md:p-9 ${
        aberto ? "" : "hover:border-(--kb-selo)"
      } ${className}`}
    >
      <h3>
        <button
          type="button"
          onClick={() => setAberto((v) => !v)}
          aria-expanded={aberto}
          aria-controls={idPainel}
          className="flex min-h-11 w-full items-center justify-between gap-4 text-left text-h3 text-hi"
        >
          {titulo}
          <span
            aria-hidden
            className={`grid size-11 shrink-0 place-items-center rounded-full border border-line font-sans text-xl leading-none text-(--kb-destaque) transition-transform duration-300 ${
              aberto ? "rotate-45" : ""
            }`}
          >
            +
          </span>
        </button>
      </h3>

      <p
        className={`mt-4 text-body text-mid ${larga ? "max-w-3xl" : "max-w-md"} ${
          aberto ? "" : "line-clamp-3"
        }`}
      >
        {descricao}
      </p>

      <motion.div
        id={idPainel}
        data-painel
        aria-hidden={aberto ? undefined : true}
        initial={false}
        animate={{ height: aberto ? "auto" : 0, opacity: aberto ? 1 : 0 }}
        transition={menosMovimento ? { duration: 0 } : { duration: 0.35, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={aberto ? undefined : -1}
          className="mt-6 inline-flex min-h-11 items-center font-display text-[0.8rem] tracking-[0.16em] text-(--kb-destaque) uppercase transition-colors hover:text-(--kb-destaque-escuro)"
        >
          {rotuloCta}
          <span aria-hidden className="ml-2">
            →
          </span>
        </a>
      </motion.div>
    </article>
  );
}
