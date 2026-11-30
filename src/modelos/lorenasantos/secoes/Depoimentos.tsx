import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/**
 * Relatos em cartões de borda fina, com a aspa em Bodoni e o texto em
 * itálico, como o banner de citação da origem. Sem nota, sem estrelas e sem
 * total: o Provimento 205/2021 da OAB trata avaliação exposta como
 * mercantilização.
 */
export function Depoimentos({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="py-14 md:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
        </Reveal>
        <RevealGroup
          como="ul"
          className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2 xl:grid-cols-3"
          intervalo={0.08}
        >
          {dados.itens.map((item) => (
            <RevealItem key={item.autor + item.texto.slice(0, 20)} como="li">
              <article className="flex h-full flex-col rounded-cartao border border-hi/15 p-7 md:p-8">
                <span aria-hidden className="font-display text-5xl leading-none text-(--ls-sand)">
                  &ldquo;
                </span>
                <blockquote className="mt-3 grow font-display text-lead italic text-hi">
                  {item.texto}
                </blockquote>
                <footer className="mt-6 border-t border-hi/15 pt-4">
                  <p className="micro text-(--ls-sand)">{item.autor}</p>
                  {item.contexto ? (
                    <p className="mt-1 text-small text-low">{item.contexto}</p>
                  ) : null}
                </footer>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
