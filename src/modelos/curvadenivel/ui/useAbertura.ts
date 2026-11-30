"use client";

import { useEffect } from "react";

/**
 * Um IntersectionObserver para a página toda: marca com data-visto cada
 * elemento [data-abre] (fotos que abrem por clip-path, réguas que se
 * desenham) quando ele entra na tela, uma vez. O CSS faz o resto. Montado
 * pelo cabeçalho, que existe em toda página do modelo.
 */
export function useAbertura() {
  useEffect(() => {
    const alvos = document.querySelectorAll<HTMLElement>("[data-abre]:not([data-visto])");
    if (!alvos.length) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-visto", "");
          observador.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    alvos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, []);
}
