type Props = {
  /** "01", "02"…: sai como //01 na cor de apoio, só onde a ordem informa (fichas). */
  numero?: string;
  texto?: string;
  className?: string;
  /** p por padrão; span dentro de títulos e legendas. */
  como?: "p" | "span";
};

/**
 * Rótulo técnico em mono, a voz de dado do modelo. Com número, é o índice da
 * ficha (//01); sem número, é o nome da prancha, marcado por um quadrado na
 * cor de apoio, como o marco das etapas.
 */
export function Rotulo({ numero, texto, className = "", como: Tag = "p" }: Props) {
  return (
    <Tag className={`tr-mono flex flex-wrap items-baseline gap-x-3 ${className}`}>
      {numero ? (
        <span className="tr-rotulo">{`//${numero}`}</span>
      ) : (
        <span aria-hidden className="tr-marco inline-block size-[7px] -translate-y-px" />
      )}
      {texto ? <span className="text-low">{texto}</span> : null}
    </Tag>
  );
}
