"use client";

import { useEffect, useRef } from "react";

/**
 * Anel discreto que segue o ponteiro com um pouco de atraso e cresce sobre
 * links e botões. Só existe com ponteiro fino e sem movimento reduzido (CSS
 * em tokens.css); o cursor do sistema nunca é escondido, e no teclado nada
 * muda (o foco continua com o contorno de :focus-visible).
 */
export function Cursor() {
  const anel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = anel.current;
    if (!el) return;
    const fino = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fino.matches || reduzido.matches) return;

    let x = -100;
    let y = -100;
    let ax = x;
    let ay = y;
    let escala = 1;
    let alvoEscala = 1;
    let quadro = 0;

    const passo = () => {
      ax += (x - ax) * 0.2;
      ay += (y - ay) * 0.2;
      escala += (alvoEscala - escala) * 0.18;
      el.style.transform = `translate3d(${ax.toFixed(1)}px,${ay.toFixed(1)}px,0) scale(${escala.toFixed(3)})`;
      const parado =
        Math.abs(x - ax) < 0.1 && Math.abs(y - ay) < 0.1 && Math.abs(alvoEscala - escala) < 0.002;
      quadro = parado ? 0 : requestAnimationFrame(passo);
    };
    const acordar = () => {
      if (!quadro) quadro = requestAnimationFrame(passo);
    };

    const aoMover = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      x = e.clientX;
      y = e.clientY;
      el.style.opacity = "1";
      const sobre = (e.target as Element | null)?.closest?.("a, button, [role='button']");
      alvoEscala = sobre ? 2.4 : 1;
      el.dataset.sobre = sobre ? "true" : "false";
      acordar();
    };
    const aoSair = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", aoMover, { passive: true });
    document.documentElement.addEventListener("pointerleave", aoSair);
    return () => {
      window.removeEventListener("pointermove", aoMover);
      document.documentElement.removeEventListener("pointerleave", aoSair);
      if (quadro) cancelAnimationFrame(quadro);
    };
  }, []);

  return (
    <div
      ref={anel}
      aria-hidden
      className="mf-cursor pointer-events-none fixed top-0 left-0 z-[90] -mt-4 -ml-4 size-8 rounded-full border border-accent opacity-0 transition-[opacity,background-color] duration-300 data-[sobre=true]:bg-[color-mix(in_srgb,var(--color-accent)_14%,transparent)]"
    />
  );
}
