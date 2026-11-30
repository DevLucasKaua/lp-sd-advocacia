"use client";

import { useSyncExternalStore } from "react";

const nada = () => () => {};

/** false no HTML do servidor e na hidratação; true depois. Sem efeito com setState. */
export function useHidratado(): boolean {
  return useSyncExternalStore(
    nada,
    () => true,
    () => false,
  );
}
