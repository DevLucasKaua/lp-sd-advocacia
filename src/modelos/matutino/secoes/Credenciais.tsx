import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/**
 * Faixa curta logo depois do sobre: o título pequeno à esquerda e os
 * registros em colunas separadas por fio, como a ficha de um documento.
 */
export function Credenciais({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative border-y border-line bg-carbon py-14 sm:py-16"
    >
      <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[16rem_1fr] lg:items-center">
        <Reveal>
          <h2 id={`${id}-titulo`} className="micro max-w-[20ch] leading-relaxed text-low">
            {dados.titulo}
          </h2>
        </Reveal>
        <RevealGroup
          como="ul"
          className="grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3 lg:divide-x"
        >
          {dados.itens.map((item) => (
            <RevealItem como="li" key={item.rotulo} className="py-5 sm:py-2 lg:px-8 lg:first:pl-0">
              <p className="font-display text-[1.2rem] leading-snug text-hi">{item.rotulo}</p>
              {item.detalhe ? <p className="mt-2 text-small text-low">{item.detalhe}</p> : null}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
