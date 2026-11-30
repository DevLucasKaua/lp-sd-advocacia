import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Cartao } from "../ui/Cartao";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/**
 * Relatos em cartões, abertos por aspas em Petrona itálico. Sem nota, sem
 * estrelas e sem total: o Provimento 205/2021 da OAB trata avaliação exposta
 * como mercantilização.
 */
export function Depoimentos({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter bg-canvas py-14 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <TituloSecao id={id}>{dados.titulo}</TituloSecao>
        </Reveal>
        <RevealGroup
          como="ul"
          className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2 md:gap-8 lg:grid-cols-3"
          intervalo={0.07}
        >
          {dados.itens.map((item) => (
            <RevealItem key={item.autor + item.texto.slice(0, 20)} como="li">
              <Cartao como="article" tom="papel" className="flex h-full flex-col">
                <span
                  aria-hidden
                  className="font-display text-[3rem] leading-none italic text-(--color-acento-texto)"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-2 grow text-small text-mid">{item.texto}</blockquote>
                <footer className="mt-6 border-t border-line pt-5">
                  <p className="font-display text-[1.125rem] font-semibold text-hi">{item.autor}</p>
                  {item.contexto ? (
                    <p className="mt-1 text-small text-low">{item.contexto}</p>
                  ) : null}
                </footer>
              </Cartao>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
