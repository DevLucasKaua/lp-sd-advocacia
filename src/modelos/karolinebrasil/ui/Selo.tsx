type Props = { className?: string };

/**
 * Ornamento do modelo: dois losangos entrelaçados em traço fino. Faz o papel
 * do monograma que a origem repetia nas faixas e divisores, sem depender do
 * logo do cliente (que chega em qualquer formato). A cor vem de `color`.
 */
export function Selo({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
      className={className}
    >
      <path d="M22 3 39 20 22 37 5 20Z" />
      <path d="M42 3 59 20 42 37 25 20Z" />
      <path d="M32 13 39 20 32 27 25 20Z" fill="currentColor" fillOpacity={0.35} />
    </svg>
  );
}
