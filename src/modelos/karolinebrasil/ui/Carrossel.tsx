"use client";

import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Props = { rotulo: string; children: ReactNode[] };

const INTERVALO = 6000;
/** Quanto a velocidade do arrasto projeta o ponto de parada (ms). */
const INERCIA = 220;

type Arrasto = { x: number; rolagem: number; t: number; v: number; moveu: boolean };

/**
 * Carrossel do método: trilha de rolagem nativa com encaixe (toque, trackpad
 * e setas do teclado quando focada) e, no mouse, arrasto como na origem: ao
 * soltar, a velocidade projeta a parada e o cartão mais próximo encaixa no
 * centro. Indicadores de 44 px; avanço automático que para ao passar o
 * ponteiro, ao focar e para sempre depois da primeira interação. Com
 * movimento reduzido não há avanço.
 */
export function Carrossel({ rotulo, children }: Props) {
  const trilha = useRef<HTMLOListElement>(null);
  const arrasto = useRef<Arrasto | null>(null);
  const [ativo, setAtivo] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [parado, setParado] = useState(false);
  const [arrastando, setArrastando] = useState(false);
  const menosMovimento = useReducedMotion();
  const total = children.length;

  /** Rolagem que centraliza o cartão i. */
  const rolagemDe = useCallback((i: number) => {
    const el = trilha.current;
    const alvo = el?.children[i] as HTMLElement | undefined;
    if (!el || !alvo) return 0;
    return alvo.offsetLeft - el.offsetLeft - (el.clientWidth - alvo.clientWidth) / 2;
  }, []);

  /** Cartão cujo centro fica mais perto do centro da trilha numa dada rolagem. */
  const maisProximo = useCallback(
    (rolagem: number) => {
      let melhor = 0;
      for (let i = 1; i < total; i++)
        if (Math.abs(rolagemDe(i) - rolagem) < Math.abs(rolagemDe(melhor) - rolagem)) melhor = i;
      return melhor;
    },
    [rolagemDe, total],
  );

  const irPara = useCallback(
    (i: number) => trilha.current?.scrollTo({ left: rolagemDe(i), behavior: "smooth" }),
    [rolagemDe],
  );

  useEffect(() => {
    const el = trilha.current;
    if (!el) return;
    const aoRolar = () => setAtivo(maisProximo(el.scrollLeft));
    el.addEventListener("scroll", aoRolar, { passive: true });
    return () => el.removeEventListener("scroll", aoRolar);
  }, [maisProximo]);

  useEffect(() => {
    if (menosMovimento || pausado || parado) return;
    const t = setInterval(() => irPara((ativo + 1) % total), INTERVALO);
    return () => clearInterval(t);
  }, [ativo, total, menosMovimento, pausado, parado, irPara]);

  // Arrasto no mouse. O encaixe e a rolagem suave saem durante o arrasto
  // (com eles cada scrollLeft pularia para um ponto de encaixe) e voltam
  // quando a rolagem até o cartão escolhido termina.
  const aoPressionar = (e: React.PointerEvent<HTMLOListElement>) => {
    setParado(true);
    const el = trilha.current;
    if (!el || e.pointerType !== "mouse" || e.button !== 0) return;
    arrasto.current = { x: e.clientX, rolagem: el.scrollLeft, t: e.timeStamp, v: 0, moveu: false };
    el.style.scrollSnapType = "none";
    el.style.scrollBehavior = "auto";
    el.setPointerCapture(e.pointerId);
    setArrastando(true);
  };

  const aoMover = (e: React.PointerEvent<HTMLOListElement>) => {
    const a = arrasto.current;
    const el = trilha.current;
    if (!a || !el) return;
    const dx = e.clientX - a.x;
    if (Math.abs(dx) > 3) a.moveu = true;
    const antes = el.scrollLeft;
    el.scrollLeft = a.rolagem - dx;
    const dt = e.timeStamp - a.t;
    if (dt > 0) a.v = (el.scrollLeft - antes) / dt;
    a.t = e.timeStamp;
  };

  const aoSoltar = () => {
    const a = arrasto.current;
    const el = trilha.current;
    arrasto.current = null;
    setArrastando(false);
    if (!a || !el) return;
    const destino = maisProximo(el.scrollLeft + a.v * INERCIA);
    const restaurar = () => {
      el.style.scrollSnapType = "";
      el.style.scrollBehavior = "";
    };
    el.addEventListener("scrollend", restaurar, { once: true });
    setTimeout(restaurar, 900);
    el.scrollTo({ left: rolagemDe(destino), behavior: menosMovimento ? "auto" : "smooth" });
  };

  return (
    <div
      onPointerEnter={() => setPausado(true)}
      onPointerLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      <ol
        ref={trilha}
        tabIndex={0}
        aria-label={rotulo}
        onPointerDown={aoPressionar}
        onPointerMove={aoMover}
        onPointerUp={aoSoltar}
        onPointerCancel={aoSoltar}
        onDragStart={(e) => e.preventDefault()}
        className={`kb-carrossel flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-[max(1.125rem,calc((100vw-900px)/2))] pb-2 focus-visible:outline-offset-[-2px] ${
          arrastando ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
      >
        {children}
      </ol>
      <div className="mt-8 flex justify-center gap-1">
        {children.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Ir para a etapa ${i + 1}`}
            aria-current={i === ativo ? "step" : undefined}
            onClick={() => {
              setParado(true);
              irPara(i);
            }}
            className="group grid min-h-11 min-w-11 place-items-center px-1"
          >
            <span
              className={`h-[3px] w-12 rounded-full transition-colors sm:w-16 ${
                i === ativo
                  ? "bg-(--kb-luz)"
                  : "bg-(--kb-banda-borda) group-hover:bg-(--kb-luz-mid)"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
