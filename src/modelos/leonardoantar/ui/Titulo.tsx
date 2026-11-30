import type { CSSProperties, ReactNode } from "react";

/**
 * Texto de título com o trecho em ênfase dentro de <em> (itálico na cor de
 * destaque, regra do tokens.css). O schema garante que a ênfase está contida
 * no texto; se não estiver, o texto sai inteiro, sem ênfase.
 */
export function ComEnfase({ texto, enfase }: { texto: string; enfase?: string }): ReactNode {
  if (!enfase) return texto;
  const i = texto.indexOf(enfase);
  if (i < 0) return texto;
  return (
    <>
      {texto.slice(0, i)}
      <em>{enfase}</em>
      {texto.slice(i + enfase.length)}
    </>
  );
}

/** Atraso do reveal do item i dentro da seção: stagger com teto em 5. */
export function atraso(i: number, baseMs = 0): CSSProperties {
  const passo = `${Math.min(i, 5)} * var(--la-stagger)`;
  return {
    "--la-reveal-delay": baseMs ? `calc(${baseMs}ms + ${passo})` : `calc(${passo})`,
  } as CSSProperties;
}

type EyebrowProps = { children: ReactNode; traco?: boolean; indice?: number; montagem?: boolean };

/** Rótulo em caixa alta acima do título; a cor é a de ênfase (claro ou escuro). */
export function Eyebrow({ children, traco = false, indice = 0, montagem = false }: EyebrowProps) {
  return (
    <p
      className={`la-eyebrow${traco ? " la-eyebrow--traco" : ""}`}
      data-la-reveal={montagem ? "montagem" : ""}
      style={atraso(indice)}
    >
      {children}
    </p>
  );
}
