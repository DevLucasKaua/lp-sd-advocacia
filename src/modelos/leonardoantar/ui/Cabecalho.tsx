"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Instagram, WhatsApp } from "@/ui/Icones";
import { movimentoReduzido } from "./useMovimentoReduzido";
import { Linkedin } from "./IconeLinkedin";
import type { Icone } from "./marca";

type ItemNav = { rotulo: string; href: string };

type Props = {
  nav: readonly ItemNav[];
  hrefWhatsApp: string;
  idHero: string;
  nome: string;
  meta: string;
  oab: string;
  icone: Icone | null;
  instagram?: string;
  instagramUsuario?: string;
  linkedin?: string;
  /** linha curta antes da OAB no rodapé do menu */
  notaMenu: string;
};

/** Duração do fechamento do menu (--la-dur-menu), para só então esconder o painel. */
const FECHAMENTO_MS = 340;

const ARIA_WHATS = "Conversar com o escritório pelo WhatsApp (abre em nova aba)";
const ARIA_LINKEDIN = "LinkedIn do escritório (abre em nova aba)";

/**
 * Cabeçalho fixo e escuro. O fundo rolado (M4) é escrito pelo MotorRolagem
 * por classe; aqui ficam o menu popup (M5, disclosure não modal: sem trava de
 * rolagem e sem inert, fecha por Esc, clique fora, foco fora e link) e a
 * seção ativa na navegação (M13).
 */
export function Cabecalho({
  nav,
  hrefWhatsApp,
  idHero,
  nome,
  meta,
  oab,
  icone,
  instagram,
  instagramUsuario,
  linkedin,
  notaMenu,
}: Props) {
  const [aberto, setAberto] = useState(false);
  const [exibido, setExibido] = useState(false);
  const [ativa, setAtiva] = useState<string | null>(null);
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const botaoFechar = useRef<HTMLButtonElement>(null);
  const painel = useRef<HTMLDivElement>(null);
  const espera = useRef<number | undefined>(undefined);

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

  const abrir = () => {
    window.clearTimeout(espera.current);
    setExibido(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setAberto(true)));
  };

  const fechar = useCallback((devolverFoco: boolean) => {
    setAberto(false);
    window.clearTimeout(espera.current);
    espera.current = window.setTimeout(
      () => setExibido(false),
      movimentoReduzido() ? 0 : FECHAMENTO_MS,
    );
    if (devolverFoco) botaoMenu.current?.focus();
  }, []);

  useEffect(() => {
    if (aberto) botaoFechar.current?.focus();
  }, [aberto]);

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar(true);
    };
    const aoTocar = (e: PointerEvent) => {
      const alvo = e.target as Node;
      if (painel.current?.contains(alvo) || botaoMenu.current?.contains(alvo)) return;
      fechar(false);
    };
    document.addEventListener("keydown", aoTeclar);
    document.addEventListener("pointerdown", aoTocar);
    return () => {
      document.removeEventListener("keydown", aoTeclar);
      document.removeEventListener("pointerdown", aoTocar);
    };
  }, [aberto, fechar]);

  useEffect(() => () => window.clearTimeout(espera.current), []);

  const aoSairFoco = (e: React.FocusEvent<HTMLDivElement>) => {
    const destino = e.relatedTarget as Node | null;
    if (!destino) return;
    if (painel.current?.contains(destino) || botaoMenu.current?.contains(destino)) return;
    fechar(false);
  };

  /** Fechar por link: o foco vai ao título da seção de destino. */
  const aoEscolher = (href: string) => {
    fechar(false);
    const secao = document.getElementById(href.slice(1));
    const titulo = secao?.querySelector<HTMLElement>("h1, h2, h3");
    if (titulo) {
      titulo.tabIndex = -1;
      window.setTimeout(() => titulo.focus({ preventScroll: true }), 0);
    }
  };

  const ariaInsta = instagramUsuario
    ? `Instagram do escritório, ${instagramUsuario} (abre em nova aba)`
    : "Instagram do escritório (abre em nova aba)";

  return (
    <>
      <header className="la-header" data-escuro="">
        <div className="la-container la-header__interno">
          <a id="marca-topo" href={`#${idHero}`} className="la-marca">
            {icone ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={icone.src}
                alt=""
                className="la-marca__icone"
                width={icone.largura}
                height={icone.altura}
              />
            ) : null}
            {/* nome acessível começa pelo texto visível (WCAG 2.5.3) */}
            <span className="la-marca__texto">
              <span className="la-marca__nome">{nome}</span>
              <span className="la-marca__meta">{meta}</span>
            </span>
            <span className="la-sr">, voltar ao início</span>
          </a>

          <nav aria-label="Navegação principal" className="la-nav">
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

          <div className="la-header__acoes">
            <a
              id="cta-topo"
              href={hrefWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="la-header__cta"
              aria-label={ARIA_WHATS}
            >
              <WhatsApp className="size-4" />
              WhatsApp
            </a>
            {instagram ? (
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="la-header__insta"
                aria-label={ariaInsta}
              >
                <Instagram className="size-4" />
              </a>
            ) : null}
            {linkedin ? (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="la-header__insta"
                aria-label={ARIA_LINKEDIN}
              >
                <Linkedin className="size-4" />
              </a>
            ) : null}
            <button
              ref={botaoMenu}
              type="button"
              className="la-hamburguer"
              onClick={() => (aberto ? fechar(true) : abrir())}
              aria-expanded={aberto}
              aria-controls="menu-mobile"
              aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            >
              <span aria-hidden />
              <span aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {/* Fora do <header>: o backdrop-filter dele criaria bloco de contenção
          para este position: fixed. */}
      <div
        ref={painel}
        id="menu-mobile"
        className={`la-menu${aberto ? " is-aberto" : ""}`}
        data-escuro=""
        role="region"
        aria-label="Menu"
        hidden={!exibido}
        onBlur={aoSairFoco}
      >
        <div className="la-menu__topo">
          <span className="la-menu__marca">
            {icone ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={icone.src} alt="" width={icone.largura} height={icone.altura} />
            ) : null}
            {nome}
          </span>
          <button
            ref={botaoFechar}
            type="button"
            className="la-menu__fechar"
            aria-label="Fechar menu"
            onClick={() => fechar(true)}
          >
            <span aria-hidden>×</span>
          </button>
        </div>

        <nav aria-label="Navegação principal, menu">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => aoEscolher(item.href)}>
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
          className="la-botao la-botao--primario la-botao--largo la-menu__whats"
          aria-label={ARIA_WHATS}
          onClick={() => fechar(false)}
        >
          <WhatsApp className="size-4" />
          <span>Falar pelo WhatsApp</span>
        </a>
        {instagram || linkedin ? (
          <div className="la-menu__insta">
            {instagram ? (
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="la-circulo"
                aria-label={ariaInsta}
              >
                <Instagram className="size-4" />
              </a>
            ) : null}
            {linkedin ? (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="la-circulo"
                aria-label={ARIA_LINKEDIN}
              >
                <Linkedin className="size-4" />
              </a>
            ) : null}
          </div>
        ) : null}
        <p className="la-menu__nota">
          {notaMenu} · {oab}
        </p>
      </div>
    </>
  );
}
