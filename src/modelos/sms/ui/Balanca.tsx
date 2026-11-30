/**
 * Balança em traço fino, desenhada no próprio modelo (decorativa, na cor da
 * tinta da faixa): o mesmo gesto do texto em contorno, sem depender de
 * imagem do cliente.
 */
export function Balanca({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 240 300"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* remate e coluna */}
      <path d="M120 14c-5 7-7 12-7 16a7 7 0 0 0 14 0c0-4-2-9-7-16Z" />
      <path d="M115 37h10M116 42h8" />
      <path d="M117 42v8M123 42v8" />
      <path d="M116.5 50c-2 60-3.5 120-6 176M123.5 50c2 60 3.5 120 6 176" />
      <path d="M113 140c-6 6-6 22 0 28M127 140c6 6 6 22 0 28M113 140h14M113 168h14" />
      {/* travessão com volutas */}
      <path d="M116 66C96 60 66 60 40 72M124 66c20-6 50-6 76 6" />
      <path d="M40 72c-8 4-9 14-2 15 6 1 7-7 2-8M200 72c8 4 9 14 2 15-6 1-7-7-2-8" />
      <circle cx="120" cy="64" r="5" />
      {/* correntes e pratos */}
      <path d="M38 87 16 176M38 87l3 89M38 87l24 89" />
      <path d="M202 87l-24 89M202 87l-3 89M202 87l22 89" />
      <path d="M8 176h64c-4 16-17 24-32 24S12 192 8 176Z" />
      <path d="M168 176h64c-4 16-17 24-32 24s-28-8-32-24Z" />
      {/* base em degraus */}
      <path d="M104 226h32l6 14h-44l6-14Z" />
      <path d="M86 240h68c4 0 8 6 8 12H78c0-6 4-12 8-12Z" />
      <path d="M66 252h108c6 0 10 6 10 14H56c0-8 4-14 10-14Z" />
      <path d="M56 266h128v8H56z" />
    </svg>
  );
}
