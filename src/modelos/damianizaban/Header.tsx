"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Fechar, Menu, WhatsApp } from "@/ui/Icones";
import { useCabecalhoCabe } from "@/ui/useCabecalhoCabe";
import type { ReactNode } from "react";
import { Botao } from "./ui/Botao";
import { Losango } from "./ui/Icones";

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
 * Barra fixa que começa transparente sobre o hero escuro (tokens invertidos
 * por `data-escuro`: marca, links e CTA em papel) e ganha fundo de papel
 * translúcido com fio depois de 40px de rolagem. Menu compacto em tela cheia
 * com links em Bodoni e losangos. A lógica de acessibilidade é a do modelo
 * base: dialog, Escape, inert no resto da página e seção ativa no menu.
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

  const sobreFoto = !rolou && !aberto;

  return (
    <>
      <header
        data-escuro={sobreFoto ? "" : undefined}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-out ${
          sobreFoto
            ? "border-b border-transparent bg-transparent"
            : "border-b border-hi/10 bg-canvas/90 backdrop-blur-sm"
        }`}
      >
        <div
          ref={barra}
          className="gutter mx-auto flex h-20 max-w-6xl items-center justify-between gap-4"
        >
          <a
            id="marca-topo"
            href={`#${idHero}`}
            className={`inline-flex min-h-11 min-w-11 shrink-0 items-center transition-opacity duration-200 hover:opacity-70 ${
              sobreFoto ? "marca-invertida" : ""
            }`}
          >
            {marca}
          </a>

          <div className="flex items-center gap-3 lg:gap-10">
            <nav aria-label="Principal" className={`hidden ${recolhido ? "" : "lg:block"}`}>
              <ul className="flex items-center gap-8">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={ativa === item.href.slice(1) ? "true" : undefined}
                      data-ativo={ativa === item.href.slice(1) ? "true" : undefined}
                      className="link-regua inline-flex min-h-11 items-center whitespace-nowrap text-base font-medium text-hi/85 transition-colors duration-200 hover:text-hi aria-[current=true]:text-hi"
                      style={{ "--regua-offset": "0.5rem" } as React.CSSProperties}
                    >
                      {item.rotulo}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              {/* O envelope esconde o CTA abaixo de lg: `hidden` no próprio
                  Botao perderia para o `inline-flex` da base dele. */}
              <div className="hidden lg:block">
                <Botao
                  id="cta-topo"
                  href={hrefWhatsApp}
                  externo
                  variante="contorno"
                  semSeta
                  icone={<WhatsApp className="size-4" />}
                  className="whitespace-nowrap"
                >
                  {nivel === 1 ? "WhatsApp" : "Falar no WhatsApp"}
                </Botao>
              </div>

              <button
                ref={botaoMenu}
                type="button"
                onClick={() => setAberto((atual) => !atual)}
                aria-expanded={aberto}
                aria-controls="menu-compacto"
                aria-label={aberto ? "Fechar menu" : "Abrir menu"}
                className={`flex min-h-11 min-w-11 items-center justify-center text-hi transition-colors duration-200 hover:text-hi/70 ${recolhido ? "" : "lg:hidden"}`}
              >
                {aberto ? <Fechar className="size-6" /> : <Menu className="size-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fora do <header> de propósito: o backdrop-filter do cabeçalho criaria
          bloco de contenção para este position: fixed. */}
      {aberto ? (
        <div
          id="menu-compacto"
          ref={painel}
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          tabIndex={-1}
          className={`gutter fixed inset-x-0 top-20 bottom-0 z-50 flex flex-col overflow-y-auto bg-canvas pt-6 pb-10 ${recolhido ? "" : "lg:hidden"}`}
        >
          <nav
            aria-label="Principal, versão compacta"
            className="flex flex-1 flex-col items-center justify-center"
          >
            <ul className="flex flex-col items-center gap-6">
              {nav.map((item, indice) => (
                <li key={item.href} className="flex flex-col items-center gap-6">
                  {indice > 0 ? <Losango className="size-2 text-hi/40" /> : null}
                  <a
                    href={item.href}
                    onClick={fechar}
                    className="flex min-h-11 items-center font-display text-2xl font-semibold text-hi transition-opacity duration-200 hover:opacity-70"
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex justify-center pb-4">
            <Botao
              href={hrefWhatsApp}
              externo
              variante="contorno"
              onClick={fechar}
              icone={<WhatsApp className="size-4" />}
              className="w-full sm:w-auto"
            >
              Falar no WhatsApp
            </Botao>
          </div>
        </div>
      ) : null}
    </>
  );
}
