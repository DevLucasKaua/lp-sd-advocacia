"use client";

import { movimentoReduzido } from "./useMovimentoReduzido";

/**
 * Voltar ao topo, só no mobile (M11). Visibilidade escrita pelo MotorRolagem;
 * ao clicar, rola ao início e devolve o foco à marca do cabeçalho.
 */
export function VoltarTopo() {
  const subir = () => {
    window.scrollTo({ top: 0, behavior: movimentoReduzido() ? "auto" : "smooth" });
    document.getElementById("marca-topo")?.focus({ preventScroll: true });
  };

  return (
    <button type="button" className="la-topo" aria-label="Voltar ao topo da página" onClick={subir}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        focusable="false"
      >
        <path d="M12 19V5" />
        <path d="m6 11 6-6 6 6" />
      </svg>
    </button>
  );
}
