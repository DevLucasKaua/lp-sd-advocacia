"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Fechar, Menu, WhatsApp } from "@/ui/Icones";
import { useCabecalhoCabe } from "@/ui/useCabecalhoCabe";
import { Seta } from "./Icones";

type ItemNav = { rotulo: string; href: string };

type Props = {
  nav: readonly ItemNav[];
  hrefWhatsApp: string;
  idHero: string;
  /** A marca vem pronta do servidor (logo ou nome curto). */
  marca: ReactNode;
  nomeCurto: string;
};

/** Elementos que saem da tabulação com o menu aberto. */
const FORA_DO_MENU = ["#conteudo", "#rodape", "#pular", "#whatsapp-flutuante"];

/**
 * Navegação em pílula flutuante. No topo ela ocupa a largura do conteúdo e é
 * transparente; ao rolar (o Motor põe .is-compacta no .cs-topo) vira vidro e,
 * no desktop, encolhe até a largura justa do que tem dentro, medida aqui.
 * Abaixo de 1280 px os links vão para um cartão que desce da pílula, com
 * Escape, foco no painel e o resto da página em `inert`. A pílula também se
 * mede (`useCabecalhoCabe`): se não couber numa linha (nome longo, muitos
 * itens), o CTA encurta e, se ainda faltar espaço, os links vão para o cartão
 * também no desktop.
 */
export function Pilula({ nav, hrefWhatsApp, idHero, marca, nomeCurto }: Props) {
  const [aberto, setAberto] = useState(false);
  const [ativa, setAtiva] = useState<string | null>(null);
  const pilula = useRef<HTMLDivElement>(null);
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const painel = useRef<HTMLDivElement>(null);
  // cabe numa linha? 1: rótulo curto no CTA; 2: links no cartão também no desktop
  const nivel = useCabecalhoCabe(pilula);
  const recolhida = nivel === 2;
  const recolhidaRef = useRef(recolhida);
  useEffect(() => {
    recolhidaRef.current = recolhida;
  }, [recolhida]);

  /* largura justa da pílula compacta: soma das peças + folgas */
  useEffect(() => {
    const el = pilula.current;
    if (!el) return;
    const medir = () => {
      const pecas = Array.from(el.children) as HTMLElement[];
      const visiveis = pecas.filter((p) => p.offsetWidth > 0);
      const soma = visiveis.reduce((t, p) => t + p.offsetWidth, 0);
      const estilo = getComputedStyle(el);
      const folga =
        parseFloat(estilo.paddingLeft) +
        parseFloat(estilo.paddingRight) +
        parseFloat(estilo.columnGap || "0") * Math.max(0, visiveis.length - 1) +
        48;
      el.style.setProperty("--cs-pilula-justa", `${Math.ceil(soma + folga)}px`);
    };
    medir();
    document.fonts?.ready.then(medir).catch(() => {});
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [nivel]);

  /* seção visível destacada na navegação */
  useEffect(() => {
    const io = new IntersectionObserver(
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
      if (el) io.observe(el);
    }
    const hero = document.getElementById(idHero);
    if (hero) io.observe(hero);
    return () => io.disconnect();
  }, [nav, idHero]);

  const fechar = useCallback((devolverFoco = true) => {
    setAberto(false);
    if (devolverFoco) botaoMenu.current?.focus();
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
    };
    const fora = FORA_DO_MENU.map((s) => document.querySelector(s)).filter(
      (el): el is HTMLElement => el !== null,
    );
    fora.forEach((el) => el.setAttribute("inert", ""));
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", aoTeclar);
    painel.current?.focus();
    const fecharNoDesktop = () => {
      if (!recolhidaRef.current && window.matchMedia("(min-width: 80rem)").matches) fechar(false);
    };
    window.addEventListener("resize", fecharNoDesktop);
    return () => {
      fora.forEach((el) => el.removeAttribute("inert"));
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", aoTeclar);
      window.removeEventListener("resize", fecharNoDesktop);
    };
  }, [aberto, fechar]);

  return (
    <header className={`cs-topo${aberto ? " is-aberto" : ""}`} data-cs-topo="">
      <div ref={pilula} className={`cs-pilula${recolhida ? " is-recolhida" : ""}`}>
        <a
          href={`#${idHero}`}
          className="cs-pilula__marca"
          aria-label={`${nomeCurto}, voltar ao início`}
        >
          {marca}
        </a>

        <nav aria-label="Principal" className="cs-nav">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={ativa === item.href.slice(1) ? "true" : undefined}
                >
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="cs-pilula__acoes">
          <a
            href={hrefWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="cs-pilula__cta"
            aria-label="Falar no WhatsApp (abre em nova aba)"
          >
            <WhatsApp />
            <span className="cs-pilula__cta-texto">
              {nivel === 1 ? "WhatsApp" : "Falar no WhatsApp"}
            </span>
          </a>
          <button
            ref={botaoMenu}
            type="button"
            className="cs-pilula__menu"
            aria-expanded={aberto}
            aria-controls="cs-menu"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            onClick={() => setAberto((a) => !a)}
          >
            {aberto ? <Fechar /> : <Menu />}
          </button>
        </div>
      </div>

      {aberto ? (
        <div
          ref={painel}
          id="cs-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          tabIndex={-1}
          className="cs-menu"
        >
          <nav aria-label="Principal, versão compacta">
            <ol>
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="cs-menu__link" onClick={() => fechar(false)}>
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <a
            href={hrefWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => fechar(false)}
            className="cs-botao cs-botao--primario cs-botao--largo"
            aria-label="Falar no WhatsApp (abre em nova aba)"
          >
            <span>Falar no WhatsApp</span>
            <span className="cs-botao__seta" aria-hidden>
              <Seta />
            </span>
          </a>
        </div>
      ) : null}
    </header>
  );
}
