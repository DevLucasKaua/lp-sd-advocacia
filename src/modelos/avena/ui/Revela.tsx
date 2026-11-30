import type { CSSProperties, ReactNode } from "react";

/**
 * Entrada ao rolar sem framer-motion, com o mesmo contrato do Reveal de
 * @/ui (sobe 28 px e acende em 0,8 s, curva dvsy), mas em server component:
 * o elemento leva `data-observar`, o vigia único do cabeçalho (ui/useVigia)
 * põe `data-visto` e a transição de CSS (tokens.css, .av-revela) faz o
 * resto. Nos grupos, os filhos entram em cascata por :nth-child. Tirar o
 * framer do modelo derrubou a hidratação, que era o maior bloqueio da
 * thread principal no Lighthouse móvel.
 *
 * Sem JavaScript (html:not(.js)) e com movimento reduzido, nasce visível.
 */
type Como = "div" | "li" | "section" | "article" | "figure" | "header" | "p" | "ul" | "ol" | "dl";

export function Reveal({
  children,
  atraso = 0,
  className = "",
  como: Tag = "div",
}: {
  children: ReactNode;
  /** atraso em segundos */
  atraso?: number;
  className?: string;
  como?: Como;
}) {
  const estilo = atraso ? ({ "--av-atraso": `${atraso}s` } as CSSProperties) : undefined;
  return (
    <Tag data-observar="" data-reveal="" className={`av-revela ${className}`} style={estilo}>
      {children}
    </Tag>
  );
}

export function RevealGroup({
  children,
  className = "",
  como: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  como?: "div" | "ul" | "ol" | "dl";
  /** mantido por compatibilidade com o Reveal de @/ui; a cascata é do CSS */
  intervalo?: number;
}) {
  return (
    <Tag data-observar="" className={`av-grupo ${className}`}>
      {children}
    </Tag>
  );
}

export function RevealItem({
  children,
  className = "",
  como: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  como?: "div" | "li" | "article" | "figure";
}) {
  return (
    <Tag data-reveal="" className={`av-item ${className}`}>
      {children}
    </Tag>
  );
}
