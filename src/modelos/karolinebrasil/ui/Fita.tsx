import { Selo } from "./Selo";

type Props = {
  variante: "escura" | "clara";
  reversa?: boolean;
  nome: string;
  apoio: string;
  className?: string;
};

/**
 * Fita de marca com o nome e uma linha de apoio repetidos, usada nas
 * transições diagonais. Decorativa: o nome já está no cabeçalho, então a fita
 * inteira sai da árvore de acessibilidade.
 */
export function Fita({ variante, reversa = false, nome, apoio, className = "" }: Props) {
  const escura = variante === "escura";
  return (
    <div
      aria-hidden
      className={`w-full overflow-hidden py-4 ${
        escura ? "bg-(--kb-banda-borda) text-(--kb-luz)" : "bg-(--kb-creme-suave) text-accent"
      } ${className}`}
    >
      <div className={reversa ? "kb-trilha-reversa" : "kb-trilha-rapida"}>
        {[0, 1].map((copia) => (
          <div key={copia} className="flex shrink-0 items-center">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex shrink-0 items-center gap-14 px-7">
                <div className="text-center">
                  <p className="font-display text-[1.7rem] leading-none tracking-[0.18em] whitespace-nowrap uppercase">
                    {nome}
                  </p>
                  <p className="mt-1.5 text-[0.6rem] font-bold tracking-[0.1em] whitespace-nowrap uppercase opacity-90">
                    {apoio}
                  </p>
                </div>
                <Selo
                  className={`h-9 w-14 shrink-0 ${escura ? "text-(--kb-selo-escuro)" : "text-(--kb-destaque)"}`}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
