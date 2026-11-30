/**
 * Seta de traço fino, desenhada por máscara em CSS (tokens.css,
 * .cn-seta-icone) e não por <svg> inline: aparece em todo botão e link de
 * ficha, e cada cópia do SVG pesaria no HTML e no payload hidratado.
 */
export function Seta({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`cn-seta-icone inline-block ${className}`} />;
}
