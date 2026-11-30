import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/** Relatos em cartões de papel sobre o greige (a página de origem não tinha relatos). */
export function Depoimentos({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "Relatos");
  return (
    <section id={id} data-greige aria-labelledby={`${id}-titulo`} className="gutter py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <Rotulo numero={numero}>{rotulo}</Rotulo>
        </Reveal>
        <h2
          id={`${id}-titulo`}
          className="mt-7 max-w-[16ch] font-display text-h2 font-light tracking-[-0.02em] text-hi"
        >
          <Palavras texto={dados.titulo} />
        </h2>
        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3" intervalo={0.08}>
          {dados.itens.map((d) => (
            <RevealItem
              key={d.autor + d.texto.slice(0, 12)}
              data-papel
              className="rounded-[20px] p-8"
            >
              <blockquote className="font-light text-hi">“{d.texto}”</blockquote>
              <p className="mt-6 font-extrabold text-hi uppercase">{d.autor}</p>
              {d.contexto ? <p className="micro mt-1 text-low">{d.contexto}</p> : null}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
