import type { DadosDe } from "@/conteudo/schema";
import { Cartao } from "@/ui/Cartao";
import { Aspas } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { TituloSecao } from "@/ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/**
 * Relatos de clientes em grade. Sem nota, sem estrelas e sem total: o
 * Provimento 205/2021 da OAB trata avaliação exposta como mercantilização.
 */
export function Depoimentos({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-carbon py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
        </Reveal>
        <RevealGroup
          como="ul"
          className="mt-10 grid gap-3 md:grid-cols-2 xl:grid-cols-3"
          intervalo={0.07}
        >
          {dados.itens.map((item) => (
            <RevealItem key={item.autor + item.texto.slice(0, 20)} como="li">
              <Cartao estatico como="article" className="flex h-full flex-col p-7 sm:p-8">
                <Aspas className="size-6 text-line-2" />
                <blockquote className="mt-6 grow text-small text-mid">{item.texto}</blockquote>
                <footer className="mt-7 border-t border-line pt-5">
                  <p className="micro text-hi">{item.autor}</p>
                  {item.contexto ? (
                    <p className="mt-1.5 text-small text-low">{item.contexto}</p>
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
