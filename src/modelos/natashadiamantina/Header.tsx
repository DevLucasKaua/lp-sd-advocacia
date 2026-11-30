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
  "#cta-topo-compacto",
];

const LINK_NAV =
  "link-regua inline-flex min-h-11 items-center font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-hi transition-colors duration-300 ease-dvsy hover:text-mid";

/**
 * Cabeçalho fixo translúcido com a navegação centrada em caixa alta e a
 * pílula de WhatsApp à direita. A lógica de acessibilidade é a do modelo base:
 * trava a rolagem, escuta Escape, põe o resto da página em `inert` e destaca
 * a seção visível no menu.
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
        className={`fixed inset-x-0 top-0 z-50 border-b bg-canvas/90 backdrop-blur transition-[border-color,background-color] duration-300 ease-dvsy ${
          rolou || aberto ? "border-line" : "border-transparent"
        }`}
      >
        <div
          ref={barra}
          className="gutter relative mx-auto flex h-16 max-w-[1200px] items-center justify-between md:h-20"
        >
          <a
            id="marca-topo"
            href={`#${idHero}`}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center transition-opacity duration-300 ease-dvsy hover:opacity-80"
          >
            {marca}
          </a>

          <nav
            aria-label="Principal"
            className={`absolute left-1/2 hidden -translate-x-1/2 ${recolhido ? "" : "xl:block"}`}
          >
            <ul className="flex items-center gap-6">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={ativa === item.href.slice(1) ? "true" : undefined}
                    data-ativo={ativa === item.href.slice(1) ? "true" : undefined}
                    className={`${LINK_NAV} whitespace-nowrap`}
                    style={{ "--regua-offset": "0.6rem" } as React.CSSProperties}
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
              className="hidden min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-6 font-sans text-[13px] font-medium uppercase tracking-[0.08em] text-on-accent transition-colors duration-300 ease-dvsy hover:bg-accent-hover md:inline-flex sm:text-[14px] sm:tracking-[0.11em]"
            >
              {nivel === 1 ? "WhatsApp" : "Falar no WhatsApp"}
            </a>
            <a
              id="cta-topo-compacto"
              href={hrefWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar no WhatsApp"
              className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-on-accent transition-colors duration-300 ease-dvsy hover:bg-accent-hover md:hidden"
            >
              <WhatsApp className="size-5" />
            </a>

            <button
              ref={botaoMenu}
              type="button"
              onClick={() => setAberto((atual) => !atual)}
              aria-expanded={aberto}
              aria-label={aberto ? "Fechar menu" : "Abrir menu"}
              className={`grid size-11 shrink-0 place-items-center rounded-full text-hi transition-colors duration-300 ease-dvsy hover:bg-carbon ${recolhido ? "" : "xl:hidden"}`}
            >
              {aberto ? <Fechar className="size-6" /> : <Menu className="size-6" />}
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
          className={`gutter fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto border-t border-line bg-canvas pt-4 pb-12 md:top-20 ${recolhido ? "" : "xl:hidden"}`}
        >
          <nav aria-label="Principal, versão compacta" className="mx-auto max-w-[1200px]">
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={fechar}
                    className="flex min-h-14 items-center font-sans text-[13px] font-medium uppercase tracking-[0.14em] text-hi transition-colors duration-300 ease-dvsy hover:text-mid"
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
            className="mx-auto mt-8 flex min-h-12 w-full max-w-[1200px] items-center justify-center gap-2 rounded-full bg-accent px-6 font-sans text-[13px] font-medium uppercase tracking-[0.08em] text-on-accent transition-colors duration-300 ease-dvsy hover:bg-accent-hover"
          >
            <WhatsApp className="size-4" />
            Falar no WhatsApp
          </a>
        </div>
      ) : null}
    </>
  );
}
