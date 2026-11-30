import type { CSSProperties, ReactNode } from "react";

/**
 * Entrada ao rolar sem framer-motion: mesmo contrato do Reveal de @/ui, mas
 * server component. O elemento leva data-abre; o observador único do
 * cabeçalho (ui/useAbertura) põe data-visto quando ele entra na tela e a
 * transição de CSS (tokens.css, .tr-revela) faz o resto. Nos grupos, os
 * filhos diretos entram em cascata por :nth-child.
 *
 * Trocar o Reveal do framer por este tirou a biblioteca inteira do bundle do
 * modelo: a hidratação de ~70 componentes motion era o maior bloqueio da
 * thread principal no Lighthouse móvel do preview público.
 *
 * Sem JavaScript (html:not(.js)) e com movimento reduzido, nasce visível.
 */
type Como = "div" | "li" | "section" | "article" | "figure" | "header" | "p" | "ul" | "ol" | "dl";

type RevealProps = {
  children: ReactNode;
  /** atraso em segundos */
  atraso?: number;
  className?: string;
  como?: Como;
};

export function Reveal({ children, atraso = 0, className = "", como: Tag = "div" }: RevealProps) {
  const estilo = atraso ? ({ "--tr-atraso": `${atraso}s` } as CSSProperties) : undefined;
  return (
    <Tag data-abre="" data-reveal="" className={`tr-revela ${className}`} style={estilo}>
      {children}
    </Tag>
  );
}

type GrupoProps = {
  children: ReactNode;
  className?: string;
  como?: "div" | "ul" | "ol" | "dl";
  /** mantido por compatibilidade com o Reveal de @/ui; a cascata é do CSS */
  intervalo?: number;
};

export function RevealGroup({ children, className = "", como: Tag = "div" }: GrupoProps) {
  return (
    <Tag data-abre="" className={`tr-grupo ${className}`}>
      {children}
    </Tag>
  );
}

type ItemProps = {
  children: ReactNode;
  className?: string;
  como?: "div" | "li" | "article" | "figure";
};

export function RevealItem({ children, className = "", como: Tag = "div" }: ItemProps) {
  return (
    <Tag data-reveal="" className={`tr-item ${className}`}>
      {children}
    </Tag>
  );
}
