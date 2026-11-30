"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { WhatsApp } from "@/ui/Icones";
import { useCabecalhoCabe } from "@/ui/useCabecalhoCabe";
import { Botao } from "./ui/Botao";
import { LinkCaps } from "./ui/LinkCaps";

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

/** Traço do ícone hambúrguer; os três viram um x e trocam para o off-white. */
const TRACO = "absolute left-0 h-px w-6 duration-300 ease-out";

/**
 * Cabeçalho fixo, creme sólido desde o topo (a origem não usa cabeçalho
 * transparente), com sombra de 1px depois de rolar. Abaixo de lg o menu é um
 * painel de tela inteira em tinta, com os itens em serifa. A acessibilidade é
 * a do modelo base: trava a rolagem, escuta Escape, põe o resto da página em
 * `inert` e destaca a seção visível no menu.
 */
export function Header({ nav, hrefWhatsApp, idHero, marca }: Props) {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [ativa, setAtiva] = useState<string | null>(null);
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const painel = useRef<HTMLDivElement>(null);
  const barra = useRef<HTMLDivElement>(null);
  // 1: rótulo curto no CTA; 2: menu recolhido também no desktop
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
        className={`fixed inset-x-0 top-0 z-50 h-16 bg-canvas transition-shadow duration-200 ease-out lg:h-20 ${
          rolou ? "shadow-[0_1px_0_0_var(--color-line)]" : "shadow-none"
        }`}
      >
        <div
          ref={barra}
          className="gutter mx-auto flex h-full max-w-6xl items-center justify-between gap-4"
        >
          <a
            id="marca-topo"
            href={`#${idHero}`}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center transition-opacity duration-200 ease-out hover:opacity-80"
          >
            {marca}
          </a>

          <nav
            aria-label="Principal"
            className={`hidden items-center gap-6 xl:gap-8 ${recolhido ? "" : "lg:flex"}`}
          >
            <ul className="flex items-center gap-5 xl:gap-6">
              {nav.map((item) => (
                <li key={item.href}>
                  <LinkCaps
                    href={item.href}
                    ativo={ativa === item.href.slice(1)}
                    className="text-hi"
                  >
                    {item.rotulo}
                  </LinkCaps>
                </li>
              ))}
            </ul>
            <Botao id="cta-topo" href={hrefWhatsApp} icone={<WhatsApp className="size-4" />}>
              {nivel >= 1 ? "WhatsApp" : "Falar no WhatsApp"}
            </Botao>
          </nav>
        </div>
      </header>

      {/* Fora do <header>: o painel cobre a tela inteira, então o botão que o
          fecha precisa ficar acima dele, no mesmo lugar do que o abriu. */}
      <button
        ref={botaoMenu}
        type="button"
        onClick={() => setAberto((atual) => !atual)}
        aria-expanded={aberto}
        aria-controls="menu-compacto"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        className={`fixed top-2.5 right-[calc(clamp(1.125rem,0.5rem_+_2.6vw,3.5rem)_-_0.625rem)] z-70 grid size-11 place-items-center transition-opacity duration-200 ease-out hover:opacity-70 ${
          recolhido ? "lg:top-4.5" : "lg:hidden"
        }`}
      >
        <span className="relative block h-4 w-6">
          <span
            className={`${TRACO} transition-[top,rotate,background-color] ${
              aberto ? "top-1/2 rotate-45 bg-invert" : "top-0 rotate-0 bg-hi"
            }`}
          />
          <span
            className={`${TRACO} top-1/2 -translate-y-1/2 transition-[opacity,background-color] ${
              aberto ? "bg-invert opacity-0" : "bg-hi opacity-100"
            }`}
          />
          <span
            className={`${TRACO} transition-[bottom,rotate,background-color] ${
              aberto ? "bottom-1/2 -rotate-45 bg-invert" : "bottom-0 rotate-0 bg-hi"
            }`}
          />
        </span>
      </button>

      {aberto ? (
        <div
          ref={painel}
          id="menu-compacto"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          tabIndex={-1}
          className={`lf-menu lf-banda fixed inset-0 z-60 flex flex-col overflow-y-auto bg-hi ${
            recolhido ? "" : "lg:hidden"
          }`}
        >
          <nav
            aria-label="Principal, versão compacta"
            className="flex flex-1 flex-col items-center justify-center px-6 py-20"
          >
            <ul className="w-full max-w-xs">
              {nav.map((item, i) => (
                <li
                  key={item.href}
                  className="lf-menu-item border-b border-invert/15"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <a
                    href={item.href}
                    onClick={fechar}
                    className="flex min-h-14 items-center justify-center py-3 font-display text-[1.75rem] leading-tight text-invert transition-opacity duration-200 ease-out hover:opacity-70"
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
            <div className="lf-menu-item mt-8" style={{ "--i": nav.length } as React.CSSProperties}>
              <Botao
                href={hrefWhatsApp}
                variante="claro"
                onClick={fechar}
                icone={<WhatsApp className="size-4" />}
              >
                Falar no WhatsApp
              </Botao>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}
