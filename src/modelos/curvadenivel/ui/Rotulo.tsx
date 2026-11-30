import { Marco } from "./Marco";

type Props = {
  texto: string;
  className?: string;
  /** p por padrão; span dentro de títulos e legendas. */
  como?: "p" | "span";
};

/**
 * Rótulo de seção em mono, marcado pelo triângulo do marco geodésico na
 * sépia de apoio, como a legenda de uma carta. Fica na coluna ao lado do
 * título, nunca empilhado em cima dele.
 */
export function Rotulo({ texto, className = "", como: Tag = "p" }: Props) {
  return (
    <Tag className={`cn-mono flex items-center gap-2.5 text-low ${className}`}>
      <Marco className="cn-apoio size-3" />
      <span>{texto}</span>
    </Tag>
  );
}
