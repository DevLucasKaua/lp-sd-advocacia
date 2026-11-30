type Props = { children: string; escura?: boolean; className?: string };

/** Etiqueta de seção da origem ("// Sobre"), acima do título. */
export function Etiqueta({ children, escura = false, className = "" }: Props) {
  return (
    <p className={`kb-etiqueta ${escura ? "kb-etiqueta-escura" : ""} ${className}`}>
      <span aria-hidden>{"// "}</span>
      {children}
    </p>
  );
}
