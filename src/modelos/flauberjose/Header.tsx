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
const FORA_DO_MENU = [
  "#conteudo",
  "#rodape",
  "#pular",
  "#marca-topo",
  "#whatsapp-flutuante",
  "#cta-topo",
];

/**
 * Cabeçalho fixo em papel, sempre opaco (o hero começa abaixo dele), com fio
 * e sombra curta quando a página rola. Menu compacto acessível: trava a
 * rolagem, escuta Escape, põe o resto da página em `inert` e destaca a seção
 * visível no menu.
 */
export function Header({ nav, hrefWhatsApp, idHero, marca }: Props) {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [ativa, setAtiva] = useState<string | null>(null);
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const painel = useRef<HTMLDivElement>(null);
  const barra = useRef<HTMLDivElement>(null);
  // cabe numa linha? 1: rótulo curto no CTA; 2: menu recolhido também no desktop
  const nivel = useCabecalhoCabe(barra);
  const recolhido = nivel === 2;

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 8);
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
        className={`fixed inset-x-0 top-0 z-50 border-b bg-canvas/95 backdrop-blur-sm transition-[box-shadow,border-color] duration-300 ease-dvsy ${
          rolou || aberto ? "border-line shadow-sm" : "border-transparent"
        }`}
      >
        <div
          ref={barra}
          className="gutter mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 md:h-20"
        >
          <a
            id="marca-topo"
            href={`#${idHero}`}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center"
          >
            {marca}
          </a>

          <nav aria-label="Principal" className={`hidden ${recolhido ? "" : "lg:block"}`}>
            <ul className="flex items-center gap-1 xl:gap-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={ativa === item.href.slice(1) ? "true" : undefined}
                    data-ativo={ativa === item.href.slice(1) ? "true" : undefined}
                    className="link-regua inline-flex min-h-11 min-w-11 items-center px-2 text-[0.9375rem] font-medium whitespace-nowrap text-hi transition-colors duration-300 ease-dvsy hover:text-(--color-acento-texto) aria-[current=true]:text-(--color-acento-texto)"
                    style={{ "--regua-offset": "0.55rem" } as React.CSSProperties}
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              id="cta-topo"
              href={hrefWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-11 items-center gap-2 rounded-sm border border-hi px-4 text-[13px] font-semibold tracking-[0.12em] whitespace-nowrap text-hi uppercase transition-colors duration-300 ease-dvsy hover:bg-hi hover:text-canvas sm:inline-flex"
            >
              <WhatsApp className="size-4" />
              {nivel === 1 ? "WhatsApp" : "Falar no WhatsApp"}
            </a>

            <button
              ref={botaoMenu}
              type="button"
              onClick={() => setAberto((atual) => !atual)}
              aria-expanded={aberto}
              aria-label={aberto ? "Fechar menu" : "Abrir menu"}
              className={`grid size-11 shrink-0 place-items-center rounded-sm border border-line-2 text-hi transition-colors duration-300 ease-dvsy hover:border-hi ${recolhido ? "" : "lg:hidden"}`}
            >
              {aberto ? <Fechar className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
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
          className={`gutter fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto overscroll-contain bg-canvas pt-8 pb-12 md:top-20 ${recolhido ? "" : "lg:hidden"}`}
        >
          <nav aria-label="Principal, versão compacta">
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <a
                    href={item.href}
                    onClick={fechar}
                    className="flex min-h-14 items-center font-display text-[1.375rem] font-medium text-hi transition-colors duration-300 ease-dvsy hover:text-(--color-acento-texto)"
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={hrefWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={fechar}
            className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-accent px-5 text-[13px] font-semibold tracking-[0.18em] text-on-accent uppercase transition-colors duration-300 ease-dvsy hover:bg-accent-hover"
          >
            <WhatsApp className="size-4" />
            Falar no WhatsApp
          </a>
        </div>
      ) : null}
    </>
  );
}
