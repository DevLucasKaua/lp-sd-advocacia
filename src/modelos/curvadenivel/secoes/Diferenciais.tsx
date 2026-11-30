import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { CabecaSecao } from "../ui/CabecaSecao";
import { Pictograma } from "../ui/Pictograma";
import { Seta } from "../ui/Seta";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

/**
 * Como o escritório conduz: grade de duas colunas sem cartão, fio no topo
 * de cada item, o marco desenhado em traço que se desenha ao entrar,
 * título, texto e um link de ação discreto.
 */
export function Diferenciais({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter bg-carbon py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <CabecaSecao
          id={id}
          titulo={dados.titulo}
          eyebrow={dados.eyebrow}
          enfase={dados.enfase}
          reserva="Condução"
          introducao={dados.introducao}
        />
        <RevealGroup
          como="ul"
          className="mt-14 grid gap-x-10 gap-y-12 md:mt-20 md:grid-cols-2 lg:ml-[calc((100%+2rem)/12*4)]"
        >
          {dados.itens.map((item) => (
            <RevealItem
              key={item.rotulo}
              como="li"
              className="flex flex-col border-t border-line-2 pt-6"
            >
              <span data-abre className="block">
                <Pictograma tipo="marco" className="size-9 text-hi" />
              </span>
              <h3 className="mt-5 text-h3 text-hi">{item.rotulo}</h3>
              <p className="mt-3 grow text-body text-mid">{item.descricao}</p>
              <a
                href={linkDoCta(item.cta)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center gap-3 self-start text-[1rem] font-medium text-hi underline decoration-line-2 underline-offset-[0.3em] transition-[text-decoration-color] duration-300 ease-dvsy hover:decoration-current"
              >
                {item.cta.rotulo}
                <Seta className="cn-seta size-4 shrink-0" />
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
