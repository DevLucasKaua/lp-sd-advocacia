"use client";

import { motion, useReducedMotion, useScroll } from "framer-motion";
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
 * Cabeçalho fixo da origem: barra transparente que ganha vidro ao rolar, fio
 * de progresso de leitura na base, menu compacto que desce por baixo da barra.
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
  // cabe numa linha? 1: rótulo curto no CTA; 2: menu recolhido também no desktop
  const nivel = useCabecalhoCabe(barra);
  const recolhido = nivel === 2;
  const menosMovimento = useReducedMotion();
  const { scrollYProgress } = useScroll();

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
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ease-dvsy ${
          rolou || aberto
            ? "border-line bg-canvas/85 backdrop-blur-[14px]"
            : "border-hi/5 bg-transparent"
        }`}
      >
        <div
          ref={barra}
          className="gutter mx-auto flex h-20 max-w-7xl items-center justify-between gap-4"
        >
          <a
            id="marca-topo"
            href={`#${idHero}`}
            className="group inline-flex min-h-11 min-w-11 items-center overflow-hidden transition-opacity duration-300 ease-dvsy hover:opacity-90"
          >
            {marca}
          </a>

          <nav aria-label="Principal" className={`hidden ${recolhido ? "" : "lg:block"}`}>
            <ul className="flex items-center gap-7 xl:gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={ativa === item.href.slice(1) ? "true" : undefined}
                    data-ativo={ativa === item.href.slice(1) ? "true" : undefined}
                    className="link-regua inline-flex min-h-11 items-center whitespace-nowrap text-[0.8125rem] tracking-wide text-mid transition-colors duration-300 ease-dvsy hover:text-hi aria-[current=true]:text-hi"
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
              aria-label="Falar no WhatsApp"
              className="fb-sombra-cta inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-3 text-[0.75rem] font-semibold text-on-accent transition-[background-color,box-shadow,transform] duration-300 ease-dvsy hover:bg-accent-hover min-[440px]:px-4 sm:px-5 sm:text-[0.8125rem]"
            >
              <WhatsApp className="size-4" />
              <span className="hidden min-[440px]:inline">
                {nivel === 1 ? "WhatsApp" : "Falar no WhatsApp"}
              </span>
            </a>

            <button
              ref={botaoMenu}
              type="button"
              onClick={() => setAberto((atual) => !atual)}
              aria-expanded={aberto}
              aria-label={aberto ? "Fechar menu" : "Abrir menu"}
              className={`grid size-11 shrink-0 place-items-center rounded-full border border-line-2 text-mid transition-colors duration-300 ease-dvsy hover:border-hi/25 hover:text-hi ${recolhido ? "" : "lg:hidden"}`}
            >
              {aberto ? <Fechar className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Fio de progresso de leitura: só aparece depois que a barra ganha fundo. */}
        <motion.div
          aria-hidden
          style={{ scaleX: scrollYProgress }}
          className={`absolute bottom-0 left-0 h-px w-full origin-left bg-linear-to-r from-low via-hi to-low transition-opacity duration-300 ease-dvsy ${
            rolou && !menosMovimento ? "opacity-100" : "opacity-0"
          }`}
        />
      </header>

      {/* Fora do <header> de propósito: o backdrop-filter do cabeçalho criaria
          bloco de contenção para este position: fixed. */}
      {aberto ? (
        <>
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={fechar}
            className={`fixed inset-0 z-40 bg-canvas/60 transition-opacity duration-300 ease-dvsy ${recolhido ? "" : "lg:hidden"}`}
          />
          <div
            ref={painel}
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            tabIndex={-1}
            className={`fixed inset-x-0 top-20 z-50 max-h-[calc(100svh-5rem)] overflow-y-auto border-b border-line bg-canvas/97 backdrop-blur-[14px] ${recolhido ? "" : "lg:hidden"}`}
          >
            <nav aria-label="Principal, versão compacta" className="gutter mx-auto max-w-7xl py-4">
              <ul className="flex flex-col divide-y divide-line">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={fechar}
                      className="flex min-h-14 items-center text-small text-mid transition-[color,padding-left] duration-300 ease-dvsy hover:pl-2 hover:text-hi"
                    >
                      {item.rotulo}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={hrefWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={fechar}
                className="fb-sombra-cta mt-5 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-accent px-7 text-small font-semibold text-on-accent transition-[background-color,box-shadow] duration-300 ease-dvsy hover:bg-accent-hover"
              >
                <WhatsApp className="size-5" />
                Falar no WhatsApp
              </a>
            </nav>
          </div>
        </>
      ) : null}
    </>
  );
}
