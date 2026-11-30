import type { ReactNode } from "react";

type TituloProps = {
  children: ReactNode;
  id?: string;
  className?: string;
};

/** Título de seção em Bodoni 600, caixa baixa, sem rótulo acima. */
export function Titulo({ children, id, className = "" }: TituloProps) {
  return (
    <h2 id={id} className={`font-display text-h2 font-semibold text-hi ${className}`}>
      {children}
    </h2>
  );
}

/** Losango e fio curto que abrem a linha em caixa alta do hero. */
export function Ornamento({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`flex items-center gap-3 text-hi ${className}`}>
      <span className="size-2 rotate-45 bg-current" />
      <span className="w-16 border-t border-current opacity-40" />
    </span>
  );
}

/**
 * Divide um título em linha de apoio (itálica) e linha grande (a última
 * palavra, em caixa alta pesada), como "Vamos trabalhar / JUNTOS". Quando a
 * última palavra é longa demais para o display, tudo vira linha de apoio.
 */
export function dividirTitulo(titulo: string): { apoio: string | null; grande: string } {
  const palavras = titulo.trim().split(/\s+/);
  const ultima = palavras[palavras.length - 1];
  if (palavras.length < 2 || palavras.length > 7 || ultima.length > 11)
    return { apoio: null, grande: titulo };
  return { apoio: palavras.slice(0, -1).join(" "), grande: ultima };
}

/** Tamanho da linha grande limitado pela palavra mais longa (ver estilos.css);
 *  `--ls-acento` abre folga para a maiúscula acentuada (SAÚDE) não invadir a
 *  linha de apoio. */
export function estiloLinhaGrande(texto: string): React.CSSProperties {
  const maior = Math.max(...texto.split(/\s+/).map((p) => p.length), 4);
  const acento = /[áàâãéêíóôõú]/i.test(texto) ? 1 : 0;
  return { "--ls-l2": maior, "--ls-acento": acento } as React.CSSProperties;
}
