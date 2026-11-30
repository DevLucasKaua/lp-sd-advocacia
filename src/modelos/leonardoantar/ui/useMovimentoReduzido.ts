"use client";

import { useSyncExternalStore } from "react";

const CONSULTA = "(prefers-reduced-motion: reduce)";

function assinar(aviso: () => void) {
  const mq = window.matchMedia(CONSULTA);
  mq.addEventListener("change", aviso);
  return () => mq.removeEventListener("change", aviso);
}

/**
 * prefers-reduced-motion sem erro de hidratação: o servidor sempre responde
 * false e o cliente corrige depois de hidratar.
 */
export function useMovimentoReduzido(): boolean {
  return useSyncExternalStore(
    assinar,
    () => window.matchMedia(CONSULTA).matches,
    () => false,
  );
}

/** Leitura pontual, para código fora de render (efeitos, handlers). */
export function movimentoReduzido(): boolean {
  return typeof window !== "undefined" && window.matchMedia(CONSULTA).matches;
}
