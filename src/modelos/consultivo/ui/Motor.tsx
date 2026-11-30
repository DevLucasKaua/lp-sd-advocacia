"use client";

import { useEffect } from "react";

const REDUZIDO = "(prefers-reduced-motion: reduce)";
/** Prender o método só com tela larga e alta o bastante para o palco caber. */
const PRENDE = "(min-width: 64rem) and (min-height: 600px)";
/** Contagem dos números (quart-out manual). */
const CONTA_MS = 1300;

const limitar = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Todo o motion da página num lugar só, sem biblioteca:
 * - reveals por IntersectionObserver (uma vez; o estado oculto só existe sob
 *   html.js, então sem JavaScript tudo está visível);
 * - contagem dos números quando 60% do número entra na tela;
 * - um único listener de rolagem passivo com requestAnimationFrame, que
 *   compacta a pílula, abre a foto do hero, troca a etapa do método preso e
 *   assenta o cartão final sobre o rodapé.
 * Com movimento reduzido: sem contagem, sem método preso, foto aberta.
 */
export function Motor() {
  useEffect(() => {
    const mqReduzido = window.matchMedia(REDUZIDO);
    const mqPrende = window.matchMedia(PRENDE);
    const reduzido = () => mqReduzido.matches;

    /* ---------- reveals ---------- */
    // o IO pode perder um elemento numa rolagem rápida (âncora, barra de
    // rolagem arrastada): o quadro de rolagem também revela tudo o que já
    // passou da linha de entrada, então nada fica para trás invisível
    let pendentes = Array.from(document.querySelectorAll<HTMLElement>("[data-cs-revela]"));
    const revelar = (el: Element) => {
      el.classList.add("is-visivel");
      ioRevela.unobserve(el);
    };
    const ioRevela = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) revelar(e.target);
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    pendentes.forEach((el) => ioRevela.observe(el));
    const revelarPassados = (vh: number) => {
      if (!pendentes.length) return;
      pendentes = pendentes.filter((el) => {
        if (el.classList.contains("is-visivel")) return false;
        if (el.getBoundingClientRect().top < vh * 0.92) {
          revelar(el);
          return false;
        }
        return true;
      });
    };

    /* ---------- contagem ---------- */
    const contar = (el: HTMLElement) => {
      const alvo = Number(el.dataset.csConta);
      const casas = el.dataset.csConta?.length ?? 1;
      if (!Number.isFinite(alvo) || reduzido()) return;
      const inicio = performance.now();
      const passo = (agora: number) => {
        const t = limitar((agora - inicio) / CONTA_MS);
        const v = Math.round(alvo * (1 - Math.pow(1 - t, 4)));
        el.textContent = t < 1 ? String(v).padStart(casas, "0") : String(el.dataset.csConta);
        if (t < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    };
    const ioConta = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          contar(e.target as HTMLElement);
          ioConta.unobserve(e.target);
        }
      },
      { threshold: 0.6 },
    );
    document.querySelectorAll("[data-cs-conta]").forEach((el) => ioConta.observe(el));

    /* ---------- rolagem ---------- */
    const topo = document.querySelector<HTMLElement>("[data-cs-topo]");
    const janela = document.querySelector<HTMLElement>("[data-cs-abre]");
    const cartao = document.querySelector<HTMLElement>("[data-cs-cobre]");
    const metodo = document.querySelector<HTMLElement>("[data-cs-metodo]");
    const trilho = metodo?.querySelector<HTMLElement>(".cs-metodo__trilho") ?? null;
    const etapas = metodo ? Array.from(metodo.querySelectorAll<HTMLElement>(".cs-etapa")) : [];
    const marcos = metodo
      ? Array.from(metodo.querySelectorAll<HTMLElement>(".cs-progresso li"))
      : [];
    let etapaAtual = -1;

    const mostrarEtapa = (i: number) => {
      if (i === etapaAtual) return;
      etapaAtual = i;
      etapas.forEach((el, k) =>
        el.setAttribute("data-estado", k === i ? "ativa" : k < i ? "saiu" : "espera"),
      );
      marcos.forEach((el, k) => el.toggleAttribute("data-ativa", k === i));
    };

    const avaliarPresa = () => {
      if (!metodo) return;
      const prende = mqPrende.matches && !reduzido() && etapas.length > 1;
      metodo.toggleAttribute("data-cs-presa", prende);
      if (!prende) mostrarEtapa(0);
    };

    let pendente = false;
    const quadro = () => {
      pendente = false;
      const vh = window.innerHeight;
      const parado = reduzido();
      topo?.classList.toggle("is-compacta", window.scrollY > 24);
      revelarPassados(vh);

      if (janela) {
        const r = janela.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) {
          const p = parado ? 1 : limitar((vh - r.top) / (vh * 0.65));
          janela.style.setProperty("--cs-abre", p.toFixed(3));
        }
      }

      if (metodo && trilho && metodo.hasAttribute("data-cs-presa")) {
        const r = trilho.getBoundingClientRect();
        const percurso = Math.max(1, r.height - vh);
        const p = limitar(-r.top / percurso);
        mostrarEtapa(Math.min(etapas.length - 1, Math.floor(p * etapas.length)));
      }

      if (cartao) {
        const r = cartao.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) {
          const p = parado ? 1 : limitar((vh - r.top) / (vh * 0.55));
          cartao.style.setProperty("--cs-cobre-p", p.toFixed(3));
        }
      }
    };
    const agendar = () => {
      if (pendente) return;
      pendente = true;
      requestAnimationFrame(quadro);
    };
    const mudouPreferencia = () => {
      avaliarPresa();
      agendar();
    };

    // âncoras rolam suave por JavaScript (o html deste modelo não tem
    // scroll-behavior: smooth, que atrasava toda rolagem programática)
    const aoClicar = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      const alvo = id ? document.getElementById(id) : null;
      if (!alvo) return;
      e.preventDefault();
      alvo.scrollIntoView({ behavior: reduzido() ? "auto" : "smooth", block: "start" });
      history.pushState(null, "", `#${id}`);
      if (!alvo.hasAttribute("tabindex")) alvo.setAttribute("tabindex", "-1");
      alvo.focus({ preventScroll: true });
    };
    document.addEventListener("click", aoClicar);

    avaliarPresa();
    agendar();
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    mqPrende.addEventListener("change", mudouPreferencia);
    mqReduzido.addEventListener("change", mudouPreferencia);
    return () => {
      ioRevela.disconnect();
      ioConta.disconnect();
      document.removeEventListener("click", aoClicar);
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
      mqPrende.removeEventListener("change", mudouPreferencia);
      mqReduzido.removeEventListener("change", mudouPreferencia);
    };
  }, []);

  return null;
}
