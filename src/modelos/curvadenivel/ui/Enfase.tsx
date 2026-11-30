/**
 * Escreve `texto` com o trecho `enfase` (quando contido nele) na sépia de
 * apoio, a cor das curvas: o termo do título que a marca quer sublinhar.
 */
export function ComEnfase({ texto, enfase }: { texto: string; enfase?: string }) {
  if (!enfase) return <>{texto}</>;
  const i = texto.indexOf(enfase);
  if (i < 0) return <>{texto}</>;
  return (
    <>
      {texto.slice(0, i)}
      <span className="cn-apoio">{enfase}</span>
      {texto.slice(i + enfase.length)}
    </>
  );
}
