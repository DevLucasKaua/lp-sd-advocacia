import type { DadosDe } from "@/conteudo/schema";
import { Aspas } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Etiqueta } from "../ui/Etiqueta";
import { rotuloDaSecao } from "../ui/rotulo";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/** Relatos em cartões creme sobre a faixa escura, aspas na cor de apoio. */
export function Depoimentos({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="bg-(--kb-banda) pt-12 pb-24 text-(--kb-luz)"
    >
      <Reveal className="gutter text-center">
        <Etiqueta escura>{rotuloDaSecao(id, "Relatos")}</Etiqueta>
        <h2 id={`${id}-titulo`} className="mx-auto mt-6 max-w-[24ch] text-h2 text-(--kb-luz)">
          {dados.titulo}
        </h2>
      </Reveal>
      <RevealGroup
        como="ul"
        className="gutter mx-auto mt-12 grid max-w-[1180px] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        {dados.itens.map((item) => (
          <RevealItem
            key={item.autor + item.texto.slice(0, 20)}
            como="li"
            className="flex flex-col rounded-2xl bg-(--kb-creme-suave) p-8 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.45)]"
          >
            <Aspas className="size-8 text-(--kb-destaque)" />
            <blockquote className="mt-5 flex-1 text-body text-mid">{item.texto}</blockquote>
            <p className="mt-6 border-t border-line/70 pt-5 font-display text-[1.1rem] text-hi">
              {item.autor}
            </p>
            {item.contexto ? <p className="text-small text-low">{item.contexto}</p> : null}
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
