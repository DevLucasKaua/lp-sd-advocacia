/**
 * Escreve `texto` com o trecho `enfase` (quando contido nele) na cor de
 * ênfase do lote em que está (ui/lotes: palha nos escuros, terra nos claros).
 */
export function ComEnfase({ texto, enfase }: { texto: string; enfase?: string }) {
  if (!enfase) return <>{texto}</>;
  const i = texto.indexOf(enfase);
  if (i < 0) return <>{texto}</>;
  return (
    <>
      {texto.slice(0, i)}
      <span className="ch-enfase">{enfase}</span>
      {texto.slice(i + enfase.length)}
    </>
  );
}
