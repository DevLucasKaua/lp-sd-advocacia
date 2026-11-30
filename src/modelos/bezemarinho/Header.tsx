"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Fechar, Menu } from "@/ui/Icones";
import { useCabecalhoCabe } from "@/ui/useCabecalhoCabe";
import { BotaoConversa } from "./ui/BotaoConversa";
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
 * Barra de ameixa escura sempre opaca, com desfoque, como o site-header da
 * origem: marca à esquerda, navegação ao centro e a pílula verde de WhatsApp à
 * direita. O menu compacto trava a rolagem, escuta Escape, põe o resto da
 * página em `inert` e destaca a seção visível.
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
        className={`fixed inset-x-0 top-0 z-50 border-b border-(--bm-champagne)/15 bg-(--bm-plum-dark)/96 text-(--bm-luz) backdrop-blur-md transition-shadow duration-500 ease-dvsy ${
          rolou && !aberto ? "shadow-[0_10px_28px_rgb(32_19_28/0.35)]" : ""
        }`}
      >
        <div
          ref={barra}
          className="gutter mx-auto flex h-18 max-w-[1180px] items-center justify-between gap-4"
        >
          <a
            id="marca-topo"
            href={`#${idHero}`}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center transition-opacity duration-300 ease-dvsy hover:opacity-85"
          >
            {marca}
          </a>

          <nav aria-label="Principal" className={`hidden ${recolhido ? "" : "xl:block"}`}>
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={ativa === item.href.slice(1) ? "true" : undefined}
                    className="inline-flex min-h-11 min-w-11 items-center rounded-full px-3.5 text-[0.85rem] font-semibold whitespace-nowrap text-(--bm-luz-mid) transition-colors duration-300 ease-dvsy hover:bg-white/6 hover:text-(--bm-luz) aria-[current=true]:bg-white/8 aria-[current=true]:text-(--bm-champagne)"
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span id="cta-topo" className="hidden sm:inline-flex">
              <BotaoConversa href={hrefWhatsApp} compacto>
                {nivel === 1 ? "WhatsApp" : "Falar no WhatsApp"}
              </BotaoConversa>
            </span>

            <button
              ref={botaoMenu}
              type="button"
              onClick={() => setAberto((atual) => !atual)}
              aria-expanded={aberto}
              aria-label={aberto ? "Fechar menu" : "Abrir menu"}
              className={`grid size-11 shrink-0 place-items-center rounded-full border border-(--bm-champagne)/25 bg-white/6 text-(--bm-luz) transition-colors duration-300 ease-dvsy hover:bg-white/12 ${recolhido ? "" : "xl:hidden"}`}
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
          className={`gutter fixed inset-x-0 top-18 bottom-0 z-50 overflow-y-auto border-t border-(--bm-champagne)/15 bg-(--bm-plum-dark) pt-6 pb-12 text-(--bm-luz) ${recolhido ? "" : "xl:hidden"}`}
        >
          <nav aria-label="Principal, versão compacta" className="mx-auto max-w-[1180px]">
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.href} className="border-b border-white/8">
                  <a
                    href={item.href}
                    onClick={fechar}
                    className="flex min-h-14 items-center text-h3 font-semibold text-(--bm-luz) transition-colors duration-300 ease-dvsy hover:text-(--bm-champagne)"
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mx-auto mt-8 max-w-[1180px]">
            <BotaoConversa href={hrefWhatsApp} className="w-full">
              Falar no WhatsApp
            </BotaoConversa>
          </div>
        </div>
      ) : null}
    </>
  );
}
