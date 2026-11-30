"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Fechar, Menu, WhatsApp } from "@/ui/Icones";
import { useCabecalhoCabe } from "@/ui/useCabecalhoCabe";
import type { ReactNode } from "react";

type ItemNav = { rotulo: string; href: string };

type Props = {
  nav: readonly ItemNav[];
  hrefWhatsApp: string;
  idHero: string;
  /** A marca vem pronta do servidor: o Header é client e não lê o JSON. */
  marca: ReactNode;
};

/** Elementos que saem da ordem de tabulação com o menu aberto. */
const FORA_DO_MENU = ["#conteudo", "#rodape", "#pular", "#marca-topo", "#whatsapp-flutuante"];

/**
 * Barra fixa que nasce transparente sobre o hero e ganha fundo creme (95%)
 * com desfoque depois de 40px de rolagem. Os links são sempre tinta sobre o
 * fundo da página: no topo, a foto do hero é transparente sob a barra
 * (máscara .ls-hero-foto), então nenhuma foto disputa com eles. O menu compacto é um
 * painel de tela cheia com os itens em Bodoni, separados por losangos.
 * A lógica de acessibilidade é a do modelo base: trava a rolagem, escuta
 * Escape, põe o resto da página em `inert` e destaca a seção visível.
 */
export function Header({ nav, hrefWhatsApp, idHero, marca }: Props) {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [ativa, setAtiva] = useState<string | null>(null);
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const painel = useRef<HTMLDivElement>(null);
  const barra = useRef<HTMLDivElement>(null);
  // cabe numa linha? o CTA mora no menu; 2: menu recolhido também no desktop
  const recolhido = useCabecalhoCabe(barra) === 2;

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 40);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        const visivel = entradas
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visivel) setAtiva(visivel.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.5, 1] },
    );
    for (const item of nav) {
      const el = document.getElementById(item.href.slice(1));
      if (el) observador.observe(el);
    }
    return () => observador.disconnect();
  }, [nav]);

  const fechar = useCallback(() => {
    setAberto(false);
    botaoMenu.current?.focus();
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") fechar();
    };
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", aoTeclar);
    const inertados = FORA_DO_MENU.map((s) => document.querySelector(s)).filter(
      (el): el is HTMLElement => el !== null,
    );
    inertados.forEach((el) => el.setAttribute("inert", ""));
    painel.current?.focus();
    return () => {
      document.body.style.overflow = overflowAnterior;
      document.removeEventListener("keydown", aoTeclar);
      inertados.forEach((el) => el.removeAttribute("inert"));
    };
  }, [aberto, fechar]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-dvsy ${
          rolou || aberto
            ? "border-b border-line bg-canvas/95 backdrop-blur-sm"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div
          ref={barra}
          className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-6 md:px-10"
        >
          <a
            id="marca-topo"
            href={`#${idHero}`}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center transition-opacity duration-300 ease-dvsy hover:opacity-70"
          >
            {marca}
          </a>

          <nav aria-label="Principal" className={`hidden ${recolhido ? "" : "xl:block"}`}>
            <ul className="flex items-center gap-6 2xl:gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={ativa === item.href.slice(1) ? "true" : undefined}
                    data-ativo={ativa === item.href.slice(1) ? "true" : undefined}
                    className="link-regua inline-flex min-h-11 items-center whitespace-nowrap font-sans text-base font-medium text-mid transition-colors duration-300 ease-dvsy hover:text-hi aria-[current=true]:text-hi"
                    style={{ "--regua-offset": "0.5rem" } as React.CSSProperties}
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={botaoMenu}
            type="button"
            onClick={() => setAberto((atual) => !atual)}
            aria-expanded={aberto}
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className={`grid size-11 shrink-0 place-items-center rounded-full text-hi transition-colors duration-300 ease-dvsy hover:bg-hi/8 ${recolhido ? "" : "xl:hidden"}`}
          >
            {aberto ? <Fechar className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </header>

      {/* Fora do <header> de propósito: o backdrop-filter do cabeçalho criaria
          bloco de contenção para este position: fixed. */}
      {aberto ? (
        <div
          ref={painel}
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          tabIndex={-1}
          className={`fixed inset-x-0 top-20 bottom-0 z-50 flex flex-col overflow-y-auto bg-canvas px-6 pt-6 pb-10 ${recolhido ? "" : "xl:hidden"}`}
        >
          <nav
            aria-label="Principal, versão compacta"
            className="flex flex-1 flex-col items-center justify-center"
          >
            <ul className="flex flex-col items-center gap-4">
              {nav.map((item, indice) => (
                <li key={item.href} className="flex flex-col items-center gap-4">
                  {indice > 0 ? (
                    <span aria-hidden className="size-2 rotate-45 bg-hi opacity-40" />
                  ) : null}
                  <a
                    href={item.href}
                    onClick={fechar}
                    className="inline-flex min-h-11 min-w-11 items-center font-display text-2xl font-semibold text-hi transition-opacity duration-300 ease-dvsy hover:opacity-70"
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex justify-center pt-8">
            <a
              href={hrefWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={fechar}
              className="micro inline-flex min-h-12 items-center gap-2 rounded-full border border-hi/80 px-6 text-hi transition-colors duration-300 ease-dvsy hover:bg-hi hover:text-canvas"
            >
              <WhatsApp className="size-4" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
