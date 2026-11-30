/**
 * Escala gráfica de prancha (0 · 10 · 50 m), decorativa: dá à legenda da
 * foto a voz de levantamento topográfico. Máscara em CSS (tokens.css,
 * .tr-escala), na cor do texto; fora da árvore de acessibilidade.
 */
export function Escala({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`tr-escala inline-block h-3.5 w-[7.5rem] ${className}`} />;
}
