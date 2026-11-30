"use client";

import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { SetaDireita, SetaEsquerda } from "./Icones";

type Relato = { texto: string; autor: string; contexto?: string };

type CarrosselProps = {
  itens: readonly Relato[];
};

const INTERVALO = 7000;

/** "P. R. Fonseca" vira "PF"; "Cliente" vira "C". */
function iniciais(nome: string): string {
  const partes = nome
    .replace(/[^\p{L}\s]/gu, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const escolhidas = partes.length > 1 ? [partes[0], partes[partes.length - 1]] : partes;
  return escolhidas.map((p) => p[0]?.toUpperCase() ?? "").join("");
}

/**
 * Um relato por vez, com setas, pontos e passagem automática a cada 7s, como
 * o carrossel em JS puro da origem. Trilho nativo com scroll-snap: o gesto de
 * arrastar funciona sem JavaScript, e as setas do teclado também trocam de
 * relato. A passagem automática para com o ponteiro ou o foco em cima e não
 * existe sob prefers-reduced-motion.
 */
export function Carrossel({ itens }: CarrosselProps) {
  const trilho = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const menosMovimento = useReducedMotion();
  const total = itens.length;

  const irPara = useCallback(
    (indice: number) => {
      const el = trilho.current;
      if (!el) return;
      const alvo = ((indice % total) + total) % total;
      el.scrollTo({ left: alvo * el.clientWidth, behavior: menosMovimento ? "auto" : "smooth" });
      setAtual(alvo);
    },
    [total, menosMovimento],
  );

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    let quadro = 0;
    const aoRolar = () => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => {
        setAtual(Math.round(el.scrollLeft / el.clientWidth));
      });
    };
    const aoRedimensionar = () => {
      el.scrollTo({
        left: Math.round(el.scrollLeft / el.clientWidth) * el.clientWidth,
        behavior: "auto",
      });
    };
    el.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRedimensionar);
    return () => {
      el.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRedimensionar);
      cancelAnimationFrame(quadro);
    };
  }, []);

  useEffect(() => {
    if (menosMovimento || pausado || total < 2) return;
    const temporizador = setInterval(() => {
      if (document.visibilityState === "visible") irPara(atual + 1);
    }, INTERVALO);
    return () => clearInterval(temporizador);
  }, [menosMovimento, pausado, total, atual, irPara]);

  const botao =
    "grid size-11 shrink-0 place-items-center rounded-full border border-(--bm-champagne)/20 bg-(--bm-surface) text-(--bm-luz) transition-[background-color,color,transform] duration-300 ease-dvsy hover:scale-105 hover:bg-(--bm-terracotta) hover:text-(--bm-plum-deep)";

  return (
    <div
      className="mx-auto max-w-[880px]"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocusCapture={() => setPausado(true)}
      onBlurCapture={() => setPausado(false)}
    >
      <div
        ref={trilho}
        role="group"
        aria-roledescription="carrossel"
        aria-label="Relatos de clientes"
        tabIndex={0}
        onKeyDown={(evento) => {
          if (evento.key === "ArrowRight") {
            evento.preventDefault();
            irPara(atual + 1);
          } else if (evento.key === "ArrowLeft") {
            evento.preventDefault();
            irPara(atual - 1);
          }
        }}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-[22px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {itens.map((item, indice) => (
          <article
            key={item.autor + item.texto.slice(0, 20)}
            aria-hidden={indice === atual ? undefined : true}
            className="relative flex w-full shrink-0 snap-start flex-col rounded-[22px] border border-(--bm-champagne)/15 bg-(--bm-surface) p-7 shadow-xl sm:p-12"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute top-5 right-7 font-display text-[4.5rem] leading-none text-(--bm-champagne)/15"
            >
              “
            </span>
            <blockquote className="relative grow text-lead text-(--bm-luz) italic">
              {item.texto}
            </blockquote>
            <footer className="mt-7 flex items-center gap-3.5 border-t border-(--bm-champagne)/15 pt-5">
              <span
                aria-hidden
                className="bm-avatar grid size-11 shrink-0 place-items-center rounded-full text-small font-extrabold text-white"
              >
                {iniciais(item.autor)}
              </span>
              <div>
                <p className="font-extrabold text-(--bm-luz)">{item.autor}</p>
                {item.contexto ? (
                  <p className="text-small text-(--bm-champagne)">{item.contexto}</p>
                ) : null}
              </div>
            </footer>
          </article>
        ))}
      </div>

      {total > 1 ? (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => irPara(atual - 1)}
            aria-label="Relato anterior"
            className={botao}
          >
            <SetaEsquerda className="size-5" />
          </button>
          <div className="flex flex-wrap justify-center">
            {itens.map((item, indice) => (
              <button
                key={item.autor + indice}
                type="button"
                onClick={() => irPara(indice)}
                aria-label={`Ir para o relato ${indice + 1}`}
                aria-current={indice === atual ? "true" : undefined}
                className="grid size-11 place-items-center rounded-full transition-colors duration-300 ease-dvsy hover:bg-white/6"
              >
                <span
                  className={`block h-2.5 rounded-full transition-[width,background-color] duration-300 ease-dvsy ${
                    indice === atual ? "w-6 bg-(--bm-champagne)" : "w-2.5 bg-(--bm-champagne)/30"
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => irPara(atual + 1)}
            aria-label="Próximo relato"
            className={botao}
          >
            <SetaDireita className="size-5" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
