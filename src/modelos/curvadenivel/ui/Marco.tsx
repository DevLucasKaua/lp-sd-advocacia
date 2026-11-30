/**
 * Marco geodésico: o triângulo com ponto central das cartas topográficas
 * (vértice de triangulação). É o marcador do modelo: rótulos, itens de
 * lista, a sede no mapa e as etapas do método.
 */
export function Marco({ className = "", cheio = false }: { className?: string; cheio?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 12 12"
      className={`inline-block shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    >
      <path d="M6 1.2 11 10.4H1Z" fill={cheio ? "currentColor" : "none"} />
      <circle
        cx="6"
        cy="7.2"
        r="1.15"
        fill={cheio ? "var(--color-canvas)" : "currentColor"}
        stroke="none"
      />
    </svg>
  );
}
