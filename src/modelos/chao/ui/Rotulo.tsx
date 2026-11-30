/** Rótulo curto em Archivo semiexpandida, caixa alta. Só onde o conteúdo traz um. */
export function Rotulo({ texto, className = "" }: { texto?: string; className?: string }) {
  if (!texto) return null;
  return <p className={`ch-rotulo text-low ${className}`}>{texto}</p>;
}
