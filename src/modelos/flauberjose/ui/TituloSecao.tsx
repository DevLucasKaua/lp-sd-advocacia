import { numeroDaSecao } from "./numeracao";

type Tom = "papel" | "tinta";

type TituloSecaoProps = {
  /** Id da seção: define o numeral e o id do h2 (`${id}-titulo`). */
  id: string;
  children: string;
  tom?: Tom;
  className?: string;
  /** Sem numeral e sem fio: sobre, destaque e contato entram direto no título. */
  semNumero?: boolean;
};

const CORES: Record<Tom, { numero: string; linha: string; titulo: string }> = {
  papel: { numero: "text-(--color-acento-texto)", linha: "bg-line-2/60", titulo: "text-hi" },
  tinta: {
    numero: "text-(--color-tinta-mid)",
    linha: "bg-(--color-tinta-linha)",
    titulo: "text-(--color-tinta-hi)",
  },
};

/**
 * Assinatura do modelo: numeral em Petrona itálico mais um fio horizontal, e
 * o h2 da seção logo abaixo.
 */
export function TituloSecao({
  id,
  children,
  tom = "papel",
  className = "",
  semNumero = false,
}: TituloSecaoProps) {
  const cor = CORES[tom];
  return (
    <div className={className}>
      {semNumero ? null : (
        <div className="flex items-center gap-4" aria-hidden="true">
          <span
            className={`font-display text-[2rem] leading-none italic md:text-[3rem] ${cor.numero}`}
          >
            {numeroDaSecao(id)}
          </span>
          <span className={`h-px flex-1 ${cor.linha}`} />
        </div>
      )}
      <h2
        id={`${id}-titulo`}
        className={`font-display text-h2 font-semibold ${semNumero ? "" : "mt-3"} ${cor.titulo}`}
      >
        {children}
      </h2>
    </div>
  );
}
