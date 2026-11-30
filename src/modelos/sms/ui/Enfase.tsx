type Props = { texto: string; enfase?: string };

/** O trecho `enfase` (que o schema garante estar no texto) sai na cor de ênfase. */
export function Enfase({ texto, enfase }: Props) {
  if (!enfase || !texto.includes(enfase)) return <>{texto}</>;
  const [antes, ...resto] = texto.split(enfase);
  return (
    <>
      {antes}
      <span className="mf-enfase">{enfase}</span>
      {resto.join(enfase)}
    </>
  );
}
