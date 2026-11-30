import type { DadosDe } from "@/conteudo/schema";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/** Relatos em cartões névoa; sem nota nem estrelas (Provimento 205). */
export function Depoimentos({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-tom="nevoa"
      className="caligrafia gutter relative bg-canvas py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <Titulo id={`${id}-titulo`} titulo={dados.titulo} classeTitulo="max-w-[16ch]" />
        <RevealGroup como="ul" className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {dados.itens.map((item) => (
            <RevealItem
              key={item.autor + item.texto.slice(0, 12)}
              como="li"
              className="flex flex-col rounded-cartao bg-panel p-7"
            >
              <blockquote className="font-display text-[1.45rem] leading-[1.3] text-hi">
                “{item.texto}”
              </blockquote>
              <p className="mt-auto pt-6 font-medium text-hi">{item.autor}</p>
              {item.contexto ? <p className="text-[0.95rem] text-mid">{item.contexto}</p> : null}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
