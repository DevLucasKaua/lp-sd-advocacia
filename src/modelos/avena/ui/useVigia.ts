"use client";

import { useEffect } from "react";

/**
 * Um IntersectionObserver para a página toda (o mesmo do chao): marca com
 * data-visto cada elemento [data-observar] (títulos por máscara, fios até o
 * selo, entradas ao rolar) quando ele entra na tela, uma vez. O CSS faz o
 * resto. Montado pelo cabeçalho, que existe em toda página do modelo.
 */
export function useVigia() {
  useEffect(() => {
    const alvos = document.querySelectorAll<HTMLElement>("[data-observar]:not([data-visto])");
    if (!alvos.length) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-visto", "");
          observador.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    alvos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, []);

  useEffect(() => contarNumeros(), []);
}

/**
 * Contagem curta (0,9 s) dos números [data-conta] quando entram na tela, no
 * mesmo efeito do cabeçalho (sem uma ilha de React por número). O HTML sai
 * com o valor final: sem JavaScript, com movimento reduzido ou se o número já
 * estiver visível ao montar, ele fica como está; só um número ainda fora da
 * tela é zerado antes de contar, então ninguém vê o salto.
 */
function contarNumeros() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const quadros = new Set<number>();
  const pendentes = [...document.querySelectorAll<HTMLElement>("[data-conta]")].filter((el) => {
    const caixa = el.getBoundingClientRect();
    return !(caixa.top < window.innerHeight && caixa.bottom > 0);
  });
  if (!pendentes.length) return;
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        observador.unobserve(e.target);
        const el = e.target as HTMLElement;
        const alvo = Number(el.dataset.conta);
        const inicio = performance.now();
        const passo = (agora: number) => {
          const t = Math.min(1, (agora - inicio) / 900);
          el.textContent = String(Math.round(alvo * (1 - (1 - t) ** 3)));
          if (t < 1) quadros.add(requestAnimationFrame(passo));
        };
        quadros.add(requestAnimationFrame(passo));
      }
    },
    { threshold: 0.6 },
  );
  for (const el of pendentes) {
    el.textContent = "0";
    observador.observe(el);
  }
  return () => {
    observador.disconnect();
    quadros.forEach(cancelAnimationFrame);
    for (const el of pendentes) el.textContent = el.dataset.conta ?? el.textContent;
  };
}
