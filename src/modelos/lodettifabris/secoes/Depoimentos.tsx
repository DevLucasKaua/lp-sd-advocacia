import type { DadosDe } from "@/conteudo/schema";
import { Aspas } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/**
 * Relatos em grade de réguas, citação em serifa. Sem nota, sem estrelas e sem
 * total: o Provimento 205/2021 da OAB trata avaliação exposta como
 * mercantilização.
 */
export function Depoimentos({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 md:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-12 max-w-2xl md:mb-16">
          <Titulo id={`${id}-titulo`} centralizado>
            {dados.titulo}
          </Titulo>
        </Reveal>
        <RevealGroup
          como="ul"
          className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-12"
          intervalo={0.07}
        >
          {dados.itens.map((item) => (
            <RevealItem
              key={item.autor + item.texto.slice(0, 20)}
              como="li"
              className="flex flex-col border-t border-line pt-6 md:pt-7"
            >
              <Aspas className="size-5 text-(--lf-ouro)" />
              <blockquote className="mt-4 grow font-display text-lead text-hi">
                {item.texto}
              </blockquote>
              <footer className="mt-6">
                <p className="micro text-hi">{item.autor}</p>
                {item.contexto ? <p className="mt-1 text-small text-mid">{item.contexto}</p> : null}
              </footer>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
