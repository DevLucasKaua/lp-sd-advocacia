"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type Props = {
  id: string;
  /** cabeçalho da seção, primeiro bloco do trilho */
  cabecalho: ReactNode;
  /** camada de fundo do palco (foto desfocada atrás dos cartões de vidro) */
  fundo?: ReactNode;
  children: ReactNode;
};

const CONSULTA = "(min-width: 64rem) and (prefers-reduced-motion: no-preference)";

/**
 * Trilho horizontal preso: no desktop o bloco tem a altura do percurso, o
 * palco gruda no topo e a faixa anda para a esquerda na mesma medida da
 * rolagem (linear, sem easing: easing em scrub parece atraso). Só transform.
 * No celular, com movimento reduzido e sem JavaScript, a mesma marcação é
 * uma lista vertical (as regras do tokens.css só valem com html.js e acima
 * de 64rem). Foco de teclado num cartão fora da tela rola a página até ele.
 */
export function Trilho({ id, cabecalho, fundo, children }: Props) {
  const secao = useRef<HTMLElement>(null);
  const faixa = useRef<HTMLDivElement>(null);
  const barra = useRef<HTMLDivElement>(null);
  const percurso = useRef(0);

  useEffect(() => {
    const s = secao.current;
    const f = faixa.current;
    if (!s || !f) return;
    const mq = window.matchMedia(CONSULTA);
    let quadro = 0;

    const medir = () => {
      if (!mq.matches) {
        s.style.removeProperty("--altura-trilho");
        f.style.transform = "";
        percurso.current = 0;
        return;
      }
      percurso.current = Math.max(0, f.scrollWidth - window.innerWidth);
      s.style.setProperty("--altura-trilho", `${window.innerHeight + percurso.current}px`);
      desenhar();
    };

    const desenhar = () => {
      quadro = 0;
      if (!mq.matches) return;
      const r = s.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      f.style.transform = `translate3d(${(-p * percurso.current).toFixed(1)}px,0,0)`;
      if (barra.current) barra.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };

    const aoRolar = () => {
      if (!quadro) quadro = requestAnimationFrame(desenhar);
    };

    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(f);
    window.addEventListener("resize", medir);
    window.addEventListener("scroll", aoRolar, { passive: true });
    mq.addEventListener("change", medir);
    // a fonte condensada muda a largura dos cartões quando chega
    document.fonts?.ready.then(medir).catch(() => undefined);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", medir);
      window.removeEventListener("scroll", aoRolar);
      mq.removeEventListener("change", medir);
      if (quadro) cancelAnimationFrame(quadro);
    };
  }, []);

  /** Tab num cartão escondido à direita: leva a rolagem até a posição dele. */
  const aoFocar = (evento: React.FocusEvent<HTMLDivElement>) => {
    const s = secao.current;
    const f = faixa.current;
    if (!s || !f || percurso.current <= 0) return;
    const cartao = (evento.target as HTMLElement).closest<HTMLElement>("[data-cartao]");
    if (!cartao) return;
    const alvo = Math.min(
      1,
      Math.max(0, (cartao.offsetLeft - window.innerWidth * 0.08) / percurso.current),
    );
    const topo = s.getBoundingClientRect().top + window.scrollY;
    const total = s.offsetHeight - window.innerHeight;
    window.scrollTo({ top: topo + alvo * total, behavior: "instant" });
  };

  return (
    <section
      ref={secao}
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-trilho="ativo"
      className="relative bg-canvas"
    >
      <div className="mf-palco relative flex flex-col justify-center overflow-hidden py-24 lg:py-0">
        {fundo}
        <div
          ref={faixa}
          onFocus={aoFocar}
          className="mf-faixa-trilho gutter relative flex flex-col gap-10 will-change-transform lg:flex-row lg:flex-wrap lg:items-stretch lg:gap-x-6 lg:gap-y-16 lg:pr-[12vw]"
        >
          {cabecalho}
          {children}
        </div>
        <div
          aria-hidden
          className="gutter absolute inset-x-0 bottom-10 hidden lg:block motion-reduce:lg:hidden"
        >
          <div className="h-px w-full bg-line">
            <div ref={barra} className="h-px w-full origin-left scale-x-0 bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}
