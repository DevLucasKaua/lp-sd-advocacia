/**
 * Escreve `texto` com o trecho `enfase` (quando contido nele) na cor de
 * apoio da marca. O schema garante que a ênfase está no título; aqui ela
 * pode cair em qualquer uma das linhas do hero.
 */
export function ComEnfase({ texto, enfase }: { texto: string; enfase?: string }) {
  if (!enfase) return <>{texto}</>;
  const i = texto.indexOf(enfase);
  if (i < 0) return <>{texto}</>;
  return (
    <>
      {texto.slice(0, i)}
      <span className="tr-rotulo">{enfase}</span>
      {texto.slice(i + enfase.length)}
    </>
  );
}
