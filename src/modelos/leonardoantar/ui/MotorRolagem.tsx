"use client";

import { useEffect } from "react";
import { movimentoReduzido } from "./useMovimentoReduzido";

/** Limiares medidos na referência (M4, M10, M11). */
const LIMIAR = { header: 40, fab: 260, topo: 520, folgaRodape: 24 };
/** Fórmula da pilha (M6): fração da altura do card coberta que leva p a 1. */
const COBERTURA = 0.82;

type Pilha = { cards: HTMLElement[]; tops: number[]; ativa: boolean; p: number[] };

/** Liga/desliga um elemento flutuante sem tirá-lo do DOM: fora de vista, sai da tabulação. */
function visibilidade(el: HTMLElement | null, visivel: boolean) {
  // o HTML do servidor nasce visível (vale sem JavaScript); a primeira
  // passada esconde, as seguintes só escrevem quando o estado muda
  if (!el || el.getAttribute("aria-hidden") === String(!visivel)) return;
  el.classList.toggle("is-visivel", visivel);
  el.setAttribute("aria-hidden", String(!visivel));
  el.tabIndex = visivel ? 0 : -1;
}

/** translateY efetivo do card agora (a origem da escala é o topo, então só ele move o topo). */
function deslocamentoY(el: HTMLElement) {
  const t = getComputedStyle(el).transform;
  return !t || t === "none" ? 0 : new DOMMatrixReadOnly(t).m42;
}

/**
 * Um único listener de rolagem (passivo) com requestAnimationFrame: no
 * máximo uma rodada de leituras e escritas por frame. Atualiza o header
 * rolado, o botão flutuante (visível e compacto no rodapé), o voltar ao topo
 * e o progresso --la-p dos cards das pilhas que estão na tela.
 */
export function MotorRolagem() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".la-header");
    const fab = document.getElementById("la-flutuante");
    const topo = document.querySelector<HTMLElement>(".la-topo");
    const rodape = document.getElementById("rodape");
    // sem hero (404), o header nasce no estado rolado
    const temHero = document.querySelector("[data-la-hero]") !== null;

    const pilhas: Pilha[] = Array.from(
      document.querySelectorAll<HTMLElement>("[data-la-pilha]"),
    ).map((el) => {
      const cards = Array.from(el.children) as HTMLElement[];
      return { cards, tops: [], ativa: false, p: cards.map(() => -1) };
    });
    const medirTops = () => {
      for (const pilha of pilhas)
        pilha.tops = pilha.cards.map((c) => parseFloat(getComputedStyle(c).top) || 0);
    };
    medirTops();

    let pendente = false;
    const quadro = () => {
      pendente = false;
      const y = window.scrollY;
      header?.classList.toggle("is-scrolled", !temHero || y > LIMIAR.header);
      visibilidade(fab, y > LIMIAR.fab);
      visibilidade(topo, y > LIMIAR.topo);
      if (fab && rodape) {
        const compacto =
          rodape.getBoundingClientRect().top <= window.innerHeight - LIMIAR.folgaRodape;
        fab.classList.toggle("is-compacto", compacto);
      }

      const reduzido = movimentoReduzido();
      for (const pilha of pilhas) {
        if (!pilha.ativa) continue;
        const caixas = pilha.cards.map((c) => c.getBoundingClientRect());
        // topo de layout (sem o translateY do encolhimento, que a transição
        // ainda pode estar interpolando): é a caixa sticky que a referência
        // mede no wrapper sem transform
        const topos = pilha.cards.map((c, i) => caixas[i].top - deslocamentoY(c));
        pilha.cards.forEach((card, i) => {
          // como a ref: preso desde que o card alcança o seu top e enquanto a
          // pilha segue por cima dele (inclusive quando ela sai empurrada)
          card.classList.toggle("is-preso", topos[i] <= pilha.tops[i] + 1);
          if (i === pilha.cards.length - 1) return;
          if (reduzido) {
            if (pilha.p[i] !== -1) {
              card.style.removeProperty("--la-p");
              pilha.p[i] = -1;
            }
            return;
          }
          // card coberto com a transformação (como a ref); o seguinte pela
          // caixa de layout (a ref lê o wrapper dele, sem transform)
          const a = caixas[i];
          const p = Math.min(1, Math.max(0, (a.bottom - topos[i + 1]) / (a.height * COBERTURA)));
          if (Math.abs(p - pilha.p[i]) >= 0.002) {
            card.style.setProperty("--la-p", p.toFixed(3));
            pilha.p[i] = p;
          }
        });
      }
    };
    const agendar = () => {
      if (pendente) return;
      pendente = true;
      requestAnimationFrame(quadro);
    };

    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        const pilha = pilhas.find((p) => p.cards[0]?.parentElement === e.target);
        if (pilha) pilha.ativa = e.isIntersecting;
      }
      agendar();
    });
    for (const pilha of pilhas)
      if (pilha.cards[0]?.parentElement) io.observe(pilha.cards[0].parentElement);

    const aoRedimensionar = () => {
      medirTops();
      agendar();
    };
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", aoRedimensionar);
    agendar();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", aoRedimensionar);
    };
  }, []);

  return null;
}
