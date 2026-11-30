"use client";

import { useEffect } from "react";

/** Parâmetros medidos na referência (M1, M2, M3). */
const SECAO = { rootMargin: "0px 0px -9% 0px", threshold: 0.035, fallbackMs: 3200 };
const ITEM = { rootMargin: "0px 0px -7% 0px", threshold: 0.07, fallbackMs: 2800 };

function mostrar(el: Element) {
  el.classList.add("is-visivel");
}

/**
 * Os reveals da página inteira num lugar só: fade de seção (M1), itens com
 * stagger (M2), máscara da foto (M3, observando o wrapper, nunca o elemento
 * com clip-path). A entrada do hero (M2h) é keyframe CSS desde o primeiro
 * frame, sem esperar a hidratação. O estado oculto só existe sob html.js no
 * CSS, então sem JavaScript tudo já está visível.
 */
export function Revelador() {
  useEffect(() => {
    const observar = (seletor: string, cfg: typeof SECAO) => {
      const alvos = Array.from(document.querySelectorAll(seletor));
      const io = new IntersectionObserver(
        (entradas) => {
          for (const e of entradas) {
            if (!e.isIntersecting) continue;
            mostrar(e.target);
            io.unobserve(e.target);
          }
        },
        { rootMargin: cfg.rootMargin, threshold: cfg.threshold },
      );
      alvos.forEach((el) => io.observe(el));
      // rede de segurança da referência: depois do prazo, tudo visível
      const prazo = window.setTimeout(() => {
        alvos.forEach(mostrar);
        io.disconnect();
      }, cfg.fallbackMs);
      return () => {
        io.disconnect();
        window.clearTimeout(prazo);
      };
    };

    const pararSecoes = observar("main > section[data-la-secao]", SECAO);
    const pararItens = observar(
      '[data-la-reveal]:not([data-la-reveal="montagem"]), [data-la-mascara]',
      ITEM,
    );
    return () => {
      pararSecoes();
      pararItens();
    };
  }, []);

  return null;
}
