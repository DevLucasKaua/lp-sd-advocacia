"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Fechar, Menu, WhatsApp } from "@/ui/Icones";
import { useVigia } from "./ui/useVigia";
import { useCabecalhoCabe } from "@/ui/useCabecalhoCabe";
import type { ReactNode } from "react";

type ItemNav = { rotulo: string; href: string };

type Props = {
  nav: readonly ItemNav[];
  hrefWhatsApp: string;
  idHero: string;
  /** A marca vem pronta do servidor (logo ou nome curto, já na versão para
      fundo escuro): o Header é client e não lê o JSON. */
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
 * Cabeçalho fixo com menu compacto acessível: trava a rolagem, escuta Escape,
 * põe o resto da página em `inert` e destaca a seção visível no menu.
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
  // o observador único das entradas e da contagem dos números
  useVigia();

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24);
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
        data-tom="veludo"
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-dvsy ${
          rolou || aberto
            ? "border-b border-line bg-canvas/95 backdrop-blur-[2px]"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div
          ref={barra}
          className="gutter mx-auto flex h-20 max-w-[1600px] items-center justify-between gap-4"
        >
          <a
            id="marca-topo"
            href={`#${idHero}`}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center transition-opacity duration-300 ease-dvsy hover:opacity-80"
          >
            {marca}
          </a>

          <nav aria-label="Principal" className={`hidden ${recolhido ? "" : "xl:block"}`}>
            <ul className="flex items-center gap-1 xl:gap-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={ativa === item.href.slice(1) ? "true" : undefined}
                    className="link-regua inline-flex min-h-11 min-w-11 items-center whitespace-nowrap px-3 text-[0.95rem] text-mid transition-colors duration-300 ease-dvsy hover:text-hi aria-[current=true]:text-hi"
                    data-ativo={ativa === item.href.slice(1) ? "true" : undefined}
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
              className="hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-accent px-5 text-[0.9rem] font-medium text-on-accent transition-colors duration-300 ease-dvsy hover:bg-accent-hover sm:inline-flex"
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
              className={`grid size-11 shrink-0 place-items-center rounded-full border border-line-2 bg-canvas/40 text-hi transition-colors duration-300 ease-dvsy hover:border-line-2 hover:bg-panel ${recolhido ? "" : "xl:hidden"}`}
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
          data-tom="veludo"
          className={`gutter fixed inset-x-0 top-20 bottom-0 z-50 overflow-y-auto border-t border-line bg-canvas pt-8 pb-12 ${recolhido ? "" : "xl:hidden"}`}
        >
          <nav aria-label="Principal, versão compacta">
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.href} className="border-b border-line">
                  <a
                    href={item.href}
                    onClick={fechar}
                    className="flex min-h-16 items-center font-display text-[2.2rem] text-hi transition-colors duration-300 ease-dvsy"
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
            className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 font-medium text-on-accent transition-colors duration-300 ease-dvsy hover:bg-accent-hover"
          >
            <WhatsApp className="size-4" />
            Falar no WhatsApp
          </a>
        </div>
      ) : null}
    </>
  );
}
