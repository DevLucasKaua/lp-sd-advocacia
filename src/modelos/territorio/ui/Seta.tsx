/**
 * Seta de traço fino, como as de cota de uma prancha. Desenhada por máscara
 * em CSS (tokens.css, .tr-seta-icone) e não por <svg> inline: aparece em
 * todo botão e ficha, e cada cópia do SVG pesava no HTML e no payload que
 * o React hidrata.
 */
export function Seta({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`tr-seta-icone inline-block ${className}`} />;
}
