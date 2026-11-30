"use client";

import { useEffect, useState } from "react";
import { WhatsApp } from "@/ui/Icones";

type Props = {
  href: string;
  idHero: string;
};

/**
 * Aparece depois que o hero sai da tela e some quando o rodapé entra, para não
 * cobrir o aviso de conformidade com a OAB. Cor da marca; um modelo que
 * oferece o verde do WhatsApp (`tema.whatsappVerde`) define --wa-fundo,
 * --wa-fundo-hover e --wa-tinta no tokens.css dele, sob
 * html[data-modelo][data-whatsapp="verde"].
 */
export function WhatsAppFlutuante({ href, idHero }: Props) {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(idHero);
    const rodape = document.getElementById("rodape");
    if (!hero || !rodape) return;

    let heroFora = false;
    let rodapeDentro = false;
    const atualizar = () => setVisivel(heroFora && !rodapeDentro);

    const observadorHero = new IntersectionObserver(
      ([entrada]) => {
        heroFora = !entrada.isIntersecting;
        atualizar();
      },
      { rootMargin: "-120px 0px 0px 0px" },
    );
    const observadorRodape = new IntersectionObserver(([entrada]) => {
      rodapeDentro = entrada.isIntersecting;
      atualizar();
    });

    observadorHero.observe(hero);
    observadorRodape.observe(rodape);
    return () => {
      observadorHero.disconnect();
      observadorRodape.disconnect();
    };
  }, [idHero]);

  return (
    <a
      id="whatsapp-flutuante"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={!visivel}
      tabIndex={visivel ? 0 : -1}
      className={`fixed right-4 bottom-4 z-40 inline-flex min-h-13 items-center gap-2.5 rounded-cartao border border-transparent bg-[var(--wa-fundo,var(--color-accent))] px-4 text-[color:var(--wa-tinta,var(--color-on-accent))] transition-[opacity,transform,background-color] duration-500 ease-dvsy hover:bg-[var(--wa-fundo-hover,var(--color-accent-hover))] sm:right-6 sm:bottom-6 ${
        visivel
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsApp className="size-5 shrink-0" />
      <span className="micro">Falar no WhatsApp</span>
    </a>
  );
}
