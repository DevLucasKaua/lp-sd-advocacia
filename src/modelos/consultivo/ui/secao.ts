import type { CSSProperties } from "react";

/** "01", "02"… para itens de lista. */
export function doisDigitos(i: number): string {
  return String(i + 1).padStart(2, "0");
}

/** Atraso do reveal do item i (stagger com teto em 6). */
export function atraso(i: number): CSSProperties {
  return { "--cs-atraso": `calc(${Math.min(i, 6)} * var(--cs-stagger))` } as CSSProperties;
}
