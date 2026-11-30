"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { RefObject } from "react";

/**
 * Quanto o cabeçalho precisa encolher para caber numa linha.
 * - 0: tudo inteiro (navegação aberta e o rótulo longo do CTA);
 * - 1: CTA com rótulo curto ("WhatsApp");
 * - 2: navegação recolhida no botão de menu, em qualquer largura (com o
 *   espaço livre, o CTA volta ao rótulo longo; no lodettifabris o CTA mora
 *   dentro da navegação e recolhe junto, como no celular).
 */
export type NivelCabecalho = 0 | 1 | 2;

/**
 * Mede a barra do cabeçalho com a mesma regra do QA visual da fábrica
 * (`layout.cabecalho` em worker/etapas/qa.ts): nenhum link, botão ou imagem
 * fora da barra, cortado, sobreposto a outro ou com o texto em duas linhas.
 * O breakpoint fixo do modelo não sabe quantos itens de menu o cliente tem nem
 * a largura da logo; por isso o cabeçalho se mede depois de montar e desce um
 * nível de cada vez até caber (F13: "FALAR NO WHATSAPP" cortado em 1024 px no
 * lodettifabris; F12: botão quebrando no pbv).
 */
export function cabecalhoCabe(barra: HTMLElement): boolean {
  const vw = document.documentElement.clientWidth;
  const caixa = barra.getBoundingClientRect();
  // o limite é a caixa da barra com o respiro lateral (alguns modelos deixam o
  // CTA entrar no respiro em 1440 px, e é o desenho aprovado), mas nunca a
  // menos de 16px da borda da janela
  const esquerda = Math.max(caixa.left, 16) - 1;
  const direita = Math.min(caixa.right, vw - 16) + 1;

  const visivel = (el: Element) => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    for (let e: Element | null = el; e && e !== document.body; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (s.display === "none" || s.visibility === "hidden" || Number(s.opacity) < 0.05)
        return false;
    }
    return true;
  };
  const todos = [...barra.querySelectorAll<HTMLElement>("a, button, img")].filter(visivel);
  const folhas = todos.filter((el) => !todos.some((o) => o !== el && el.contains(o)));

  const caixas: DOMRect[] = [];
  for (const el of folhas) {
    const r = el.getBoundingClientRect();
    if (r.right > direita || r.left < esquerda) return false;
    if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== "visible")
      return false;
    const texto = (el.innerText ?? "").trim();
    if (texto && !texto.includes("\n") && linhasDeTexto(el) > 1) return false;
    caixas.push(r);
  }
  for (let i = 0; i < caixas.length; i++) {
    for (let j = i + 1; j < caixas.length; j++) {
      const a = caixas[i];
      const b = caixas[j];
      const ix = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const iy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ix > 2 && iy > 2 && ix * iy > 0.1 * Math.min(a.width * a.height, b.width * b.height))
        return false;
    }
  }
  return true;
}

/** Linhas que o texto ocupa (tops distintos dos retângulos dos nós de texto). */
function linhasDeTexto(el: HTMLElement): number {
  const tops: number[] = [];
  const andar = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = andar.nextNode(); n; n = andar.nextNode()) {
    if (!n.textContent?.trim()) continue;
    const faixa = document.createRange();
    faixa.selectNodeContents(n);
    for (const r of faixa.getClientRects()) {
      if (r.width < 2 || r.height < 4) continue;
      if (!tops.some((t) => Math.abs(t - r.top) < r.height * 0.5)) tops.push(r.top);
    }
  }
  return Math.max(1, tops.length);
}

/**
 * Nível do cabeçalho para a largura atual. O servidor sempre pinta o nível 0;
 * no cliente, antes da próxima pintura, a barra é medida e o nível sobe até
 * caber. Quando a barra fica mais larga do que estava ao subir de nível
 * (janela maior, fonte carregada), volta ao 0 e mede de novo.
 */
export function useCabecalhoCabe(barra: RefObject<HTMLElement | null>): NivelCabecalho {
  const [nivel, setNivel] = useState<NivelCabecalho>(0);
  const estado = useRef({ nivel: 0 as NivelCabecalho, larguraAoSubir: 0 });

  // a cada nível novo, mede antes de pintar e sobe de novo se ainda não cabe
  useLayoutEffect(() => {
    estado.current.nivel = nivel;
    const el = barra.current;
    if (!el) return;
    el.setAttribute("data-cabecalho-nivel", String(nivel));
    avaliar(el, estado.current, setNivel);
  }, [nivel, barra]);

  useEffect(() => {
    const el = barra.current;
    if (!el) return;
    const e = estado.current;
    /** volta ao nível 0 e mede de novo (o efeito de layout sobe o que precisar) */
    const recomecar = () => {
      e.larguraAoSubir = 0;
      if (e.nivel === 0) avaliar(el, e, setNivel);
      else setNivel(0);
    };
    const observador = new ResizeObserver(() => {
      if (e.nivel > 0 && el.clientWidth > e.larguraAoSubir + 1) recomecar();
      else avaliar(el, e, setNivel);
    });
    observador.observe(el);
    // a fonte do título chega depois do primeiro layout e muda as larguras
    let vivo = true;
    document.fonts?.ready.then(() => vivo && recomecar());
    return () => {
      vivo = false;
      observador.disconnect();
    };
  }, [barra]);

  return nivel;
}

/** Mede o DOM do nível atual e sobe um nível se a barra não cabe. */
function avaliar(
  el: HTMLElement,
  e: { nivel: NivelCabecalho; larguraAoSubir: number },
  setNivel: (n: NivelCabecalho) => void,
) {
  if (e.nivel === 2 || cabecalhoCabe(el)) return;
  e.larguraAoSubir = el.clientWidth;
  setNivel((e.nivel + 1) as NivelCabecalho);
}
