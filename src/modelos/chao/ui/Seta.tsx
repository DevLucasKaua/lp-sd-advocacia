/** Seta desenhada por máscara (tokens.css, .ch-seta-icone): sem SVG inline repetido no HTML. */
export function Seta({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`ch-seta-icone inline-block ${className}`} />;
}
