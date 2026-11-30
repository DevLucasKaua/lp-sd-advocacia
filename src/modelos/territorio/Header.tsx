"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { WhatsApp } from "@/ui/Icones";
import { useCabecalhoCabe } from "@/ui/useCabecalhoCabe";
import { Botao } from "./ui/Botao";
import { useAbertura } from "./ui/useAbertura";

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

/** Traço do ícone; os dois viram um x. */
const TRACO = "absolute left-0 h-px w-6 bg-current duration-500 ease-dvsy";

/**
 * Barra fina e opaca, papel sobre papel, com régua de 1px depois de rolar.
 * Navegação em mono com o índice de cada item (01 Atuação), como o índice de
 * pranchas de um caderno de projeto. Abaixo de lg (ou quando a barra não
 * cabe numa linha, pelo useCabecalhoCabe) o menu é uma cortina na
 * faixa escura que desce por clip-path. Acessibilidade do modelo base: trava
 * a rolagem, Escape fecha, o resto da página fica `inert` e a seção visível
 * fica marcada.
 */
export function Header({ nav, hrefWhatsApp, idHero, marca }: Props) {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [ativa, setAtiva] = useState<string | null>(null);
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const painel = useRef<HTMLDivElement>(null);
  const barra = useRef<HTMLDivElement>(null);
  // cabe numa linha? o CTA já é curto; 2: menu recolhido na cortina também no desktop
  const recolhido = useCabecalhoCabe(barra) === 2;
  useAbertura();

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
        className={`fixed inset-x-0 top-0 z-50 h-16 bg-canvas transition-[box-shadow] duration-500 ease-dvsy lg:h-[4.5rem] ${
          rolou ? "shadow-[0_1px_0_0_var(--color-line)]" : "shadow-none"
        }`}
      >
        <div
          ref={barra}
          className="gutter mx-auto flex h-full max-w-[1440px] items-center justify-between gap-6"
        >
          <a
            id="marca-topo"
            href={`#${idHero}`}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center transition-opacity duration-300 ease-dvsy hover:opacity-75"
          >
            {marca}
          </a>

          <nav
            aria-label="Principal"
            className={`hidden items-center gap-8 ${recolhido ? "" : "lg:flex"}`}
          >
            <ul className="flex items-center gap-1 xl:gap-3">
              {nav.map((item) => {
                const atual = ativa === item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={atual ? "location" : undefined}
                      className={`tr-mono inline-flex min-h-11 items-center gap-1.5 px-2 transition-colors duration-300 ease-dvsy hover:text-hi ${
                        atual ? "text-hi" : "text-low"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`inline-block size-[5px] transition-opacity duration-300 ease-dvsy ${
                          atual ? "tr-marco opacity-100" : "opacity-0"
                        }`}
                      />
                      <span
                        className={`border-b pb-0.5 transition-colors duration-300 ease-dvsy ${
                          atual ? "border-current" : "border-transparent"
                        }`}
                      >
                        {item.rotulo}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <Botao
              id="cta-topo"
              href={hrefWhatsApp}
              icone={<WhatsApp className="size-4" />}
              className="min-h-11 gap-4 text-[0.9375rem]"
            >
              WhatsApp
            </Botao>
          </nav>
        </div>
      </header>

      {/* Fora do <header>: a cortina cobre a tela, então o botão que a fecha
          fica acima dela, no mesmo lugar do que a abriu. */}
      <button
        ref={botaoMenu}
        type="button"
        onClick={() => setAberto((atual) => !atual)}
        aria-expanded={aberto}
        aria-controls="menu-compacto"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        className={`fixed top-2.5 lg:top-3.5 right-[calc(clamp(1.125rem,0.5rem_+_2.6vw,3.5rem)_-_0.625rem)] z-70 grid size-11 place-items-center transition-colors duration-500 ease-dvsy ${recolhido ? "" : "lg:hidden"} ${
          aberto ? "tr-sobre-inverso" : "text-hi"
        }`}
      >
        <span className="relative block h-3 w-6">
          <span
            className={`${TRACO} transition-[top,rotate] ${aberto ? "top-1/2 rotate-45" : "top-0"}`}
          />
          <span
            className={`${TRACO} transition-[bottom,rotate] ${
              aberto ? "bottom-1/2 -rotate-45" : "bottom-0"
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
          data-inverso
          className={`tr-menu fixed inset-0 z-60 flex flex-col overflow-y-auto ${recolhido ? "" : "lg:hidden"}`}
        >
          <nav
            aria-label="Principal, versão compacta"
            className="gutter flex flex-1 flex-col justify-between pt-24 pb-10"
          >
            <ul>
              {nav.map((item, i) => (
                <li
                  key={item.href}
                  className="tr-menu-item border-t border-line last:border-b"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <a
                    href={item.href}
                    onClick={fechar}
                    className="flex min-h-15 items-center py-3 text-[1.75rem] leading-tight font-medium tracking-[-0.02em] text-hi transition-opacity duration-300 ease-dvsy hover:opacity-70"
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
            <div
              className="tr-menu-item mt-10"
              style={{ "--i": nav.length } as React.CSSProperties}
            >
              <Botao
                href={hrefWhatsApp}
                onClick={fechar}
                icone={<WhatsApp className="size-4" />}
                className="w-full"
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
