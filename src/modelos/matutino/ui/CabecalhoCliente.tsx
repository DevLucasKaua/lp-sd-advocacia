"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Fechar, Menu, WhatsApp } from "@/ui/Icones";
import { useCabecalhoCabe } from "@/ui/useCabecalhoCabe";
import { Monograma } from "./Monograma";

type ItemNav = { rotulo: string; href: string };

type Props = {
  nav: readonly ItemNav[];
  hrefWhatsApp: string;
  idHero: string;
  nome: string;
  complemento: string;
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
 * Cabeçalho transparente sobre o hero que ganha vidro grafite ao rolar, some
 * ao descer e volta ao subir. Menu compacto acessível (Escape, inert, foco),
 * com a lógica do base.
 */
export function CabecalhoCliente({ nav, hrefWhatsApp, idHero, nome, complemento }: Props) {
  const [rolou, setRolou] = useState(false);
  const [escondido, setEscondido] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [ativa, setAtiva] = useState<string | null>(null);
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const painel = useRef<HTMLDivElement>(null);
  const barra = useRef<HTMLDivElement>(null);
  // cabe numa linha? 1: rótulo curto no CTA; 2: menu recolhido também no desktop
  const nivel = useCabecalhoCabe(barra);
  const menuRecolhido = nivel === 2;
  const menosMovimento = useReducedMotion();

  useEffect(() => {
    let anterior = window.scrollY;
    const aoRolar = () => {
      const y = window.scrollY;
      setRolou(y > 24);
      setEscondido(y > 480 && y > anterior + 4);
      if (y < anterior - 4 || y <= 480) setEscondido(false);
      anterior = y;
    };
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

  const recolhido = escondido && !aberto;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,transform] duration-500 ease-dvsy ${
          rolou || aberto
            ? "border-b border-line bg-canvas/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        } ${recolhido ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div
          ref={barra}
          className="gutter mx-auto flex h-20 max-w-[1500px] items-center justify-between gap-4"
        >
          <a
            id="marca-topo"
            href={`#${idHero}`}
            className="group inline-flex min-h-11 min-w-11 items-center gap-3 xl:shrink-0"
            aria-label={`${nome} ${complemento}`.trim()}
          >
            <Monograma className="h-9 w-auto shrink-0 text-hi transition-transform duration-700 ease-dvsy group-hover:-rotate-6 sm:h-10" />
            <span aria-hidden className="flex min-w-0 flex-col leading-none">
              <span className="truncate font-display text-[0.95rem] tracking-[0.16em] text-hi uppercase sm:text-[1.05rem]">
                {nome}
              </span>
              {complemento ? (
                <span className="mt-1.5 text-[0.6rem] tracking-[0.42em] text-low uppercase">
                  {complemento}
                </span>
              ) : null}
            </span>
          </a>

          <nav aria-label="Principal" className={`hidden ${menuRecolhido ? "" : "xl:block"}`}>
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={ativa === item.href.slice(1) ? "true" : undefined}
                    data-ativo={ativa === item.href.slice(1) ? "true" : undefined}
                    className="link-regua micro inline-flex min-h-11 items-center px-3 whitespace-nowrap text-low transition-colors duration-300 ease-dvsy hover:text-hi aria-[current=true]:text-hi"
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
              className="micro hidden min-h-11 items-center gap-2.5 rounded-full border border-line-2 px-5 whitespace-nowrap text-hi transition-colors duration-500 ease-dvsy hover:border-accent hover:bg-accent hover:text-on-accent sm:inline-flex"
            >
              <WhatsApp className="size-4" />
              Falar agora
            </a>

            <button
              ref={botaoMenu}
              type="button"
              onClick={() => setAberto((atual) => !atual)}
              aria-expanded={aberto}
              aria-label={aberto ? "Fechar menu" : "Abrir menu"}
              className={`grid size-11 shrink-0 place-items-center rounded-full border border-line-2 text-hi transition-colors duration-300 ease-dvsy hover:bg-panel ${menuRecolhido ? "" : "xl:hidden"}`}
            >
              {aberto ? <Fechar className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fora do <header>: o backdrop-filter criaria bloco de contenção para o fixed. */}
      <AnimatePresence>
        {aberto ? (
          <motion.div
            ref={painel}
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            tabIndex={-1}
            initial={menosMovimento ? false : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={menosMovimento ? undefined : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className={`gutter fixed inset-x-0 top-20 bottom-0 z-50 flex flex-col overflow-y-auto bg-canvas pt-6 pb-12 ${menuRecolhido ? "" : "xl:hidden"}`}
          >
            <nav aria-label="Principal, versão compacta">
              <ul className="flex flex-col">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    className="border-b border-line"
                    initial={menosMovimento ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={item.href}
                      onClick={fechar}
                      className="flex min-h-16 items-center justify-between font-display text-[1.6rem] text-hi"
                    >
                      {item.rotulo}
                      <span className="micro text-low">{String(i + 1).padStart(2, "0")}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <a
              href={hrefWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={fechar}
              className="micro mt-10 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-on-accent"
            >
              <WhatsApp className="size-4" />
              Falar no WhatsApp
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
