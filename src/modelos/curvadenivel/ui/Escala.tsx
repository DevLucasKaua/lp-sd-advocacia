/**
 * Escala gráfica de carta (trechos alternados cheio e vazado), decorativa.
 * Abre da esquerda quando entra na tela (data-visto no ancestral).
 */
export function Escala({ trechos = 4, className = "" }: { trechos?: number; className?: string }) {
  return (
    <span aria-hidden className={`cn-escala flex h-1.5 ${className}`}>
      {Array.from({ length: trechos }, (_, i) => (
        <span key={i} className="cn-escala-trecho -ml-px block h-full flex-1 first:ml-0" />
      ))}
    </span>
  );
}
