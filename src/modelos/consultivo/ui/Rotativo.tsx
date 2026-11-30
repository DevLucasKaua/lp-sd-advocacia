"use client";

import { useEffect, useRef, useState } from "react";
import { Pausa, Tocar } from "./Icones";
import { useMovimentoReduzido } from "./movimento";

/** Tempo de cada frente na tela (a troca em si leva --cs-lento). */
const INTERVALO = 3200;

type Props = { itens: readonly string[] };

/**
 * Rótulo do hero que gira pelas frentes de atuação. Pausa com o ponteiro em
 * cima, com o foco dentro, fora da tela e no botão (WCAG 2.2.2); com
 * movimento reduzido fica parado na primeira. Leitor de tela ouve a frente
 * atual por uma região aria-live educada; o giro visual fica aria-hidden.
 */
export function Rotativo({ itens }: Props) {
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [suspenso, setSuspenso] = useState(false);
  const [visivel, setVisivel] = useState(true);
  const reduzido = useMovimentoReduzido();
  const raiz = useRef<HTMLDivElement>(null);
  const gira = itens.length > 1 && !reduzido;
  const parado = !gira || pausado || suspenso || !visivel;

  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (parado) return;
    const t = window.setInterval(() => setAtual((i) => (i + 1) % itens.length), INTERVALO);
    return () => window.clearInterval(t);
  }, [parado, itens.length]);

  const estado = (i: number) => {
    if (i === atual) return "ativo";
    if (i === (atual - 1 + itens.length) % itens.length) return "saiu";
    return "espera";
  };

  return (
    <div
      ref={raiz}
      className={`cs-rotativo${parado ? " is-parado" : ""}`}
      onPointerEnter={() => setSuspenso(true)}
      onPointerLeave={() => setSuspenso(false)}
      onFocus={() => setSuspenso(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setSuspenso(false);
      }}
    >
      <span className="cs-rotativo__ponto" aria-hidden />
      <span className="cs-rotativo__janela" aria-hidden>
        {itens.map((item, i) => (
          <span key={item} className="cs-rotativo__item" data-estado={estado(i)}>
            {item}
          </span>
        ))}
      </span>
      <span className="cs-sr" aria-live={gira ? "polite" : "off"} aria-atomic="true">
        {itens[atual]}
      </span>
      {gira ? (
        <button
          type="button"
          className="cs-rotativo__pausa"
          aria-label={pausado ? "Retomar a troca das frentes" : "Pausar a troca das frentes"}
          onClick={() => setPausado((p) => !p)}
        >
          {pausado ? <Tocar /> : <Pausa />}
        </button>
      ) : null}
    </div>
  );
}
