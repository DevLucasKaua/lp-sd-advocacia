import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Losango } from "../ui/Icones";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/**
 * Relatos em citações editoriais: losango, frase em Bodoni itálico e autor em
 * caixa alta condensada, em duas colunas separadas por fio. Sem nota, sem
 * estrelas e sem total: o Provimento 205/2021 da OAB trata avaliação exposta
 * como mercantilização.
 */
export function Depoimentos({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="bg-canvas py-14 md:py-20 lg:py-28">
      <div className="gutter mx-auto max-w-6xl">
        <Reveal>
          <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
        </Reveal>

        <RevealGroup
          como="ul"
          intervalo={0.1}
          className="mt-10 grid gap-x-12 border-t border-hi/15 md:mt-14 md:grid-cols-2"
        >
          {dados.itens.map((item) => (
            <RevealItem
              key={item.autor + item.texto.slice(0, 20)}
              como="li"
              className="flex flex-col border-b border-hi/15 py-8 md:py-10"
            >
              <Losango className="size-2 text-hi" />
              <blockquote className="mt-5 grow font-display text-xl leading-snug text-hi italic md:text-2xl">
                {item.texto}
              </blockquote>
              <footer className="mt-6">
                <p className="micro text-hi">{item.autor}</p>
                {item.contexto ? (
                  <p className="mt-1.5 text-small text-low">{item.contexto}</p>
                ) : null}
              </footer>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
