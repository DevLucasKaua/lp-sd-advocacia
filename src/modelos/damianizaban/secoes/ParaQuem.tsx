import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Losango } from "../ui/Icones";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/**
 * Seção escura com as situações em cartões numerados de borda translúcida
 * (número em Oswald que acende no hover, título em Bodoni). Fecha com um
 * losango, a chamada e o CTA de contorno lado a lado.
 */
export function ParaQuem({ id, dados }: Props) {
  const n = dados.situacoes.length;
  const colunas = n === 4 ? "md:grid-cols-2" : "md:grid-cols-3";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-escuro=""
      className="bg-canvas py-14 md:py-20 lg:py-28"
    >
      <div className="gutter mx-auto max-w-6xl">
        <Reveal>
          <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
        </Reveal>

        <RevealGroup
          como="ul"
          intervalo={0.12}
          className={`mt-10 grid gap-6 md:mt-14 md:gap-8 ${colunas}`}
        >
          {dados.situacoes.map((item, indice) => (
            <RevealItem
              key={item.titulo}
              como="li"
              className="group flex h-full flex-col rounded-cartao border border-hi/15 p-6 transition-[transform,border-color,background-color] duration-300 ease-out hover:border-hi/40 hover:bg-hi/[0.04] motion-safe:hover:-translate-y-1.5 md:p-8"
            >
              <span
                aria-hidden
                className="caps text-3xl font-semibold text-low transition-colors duration-300 group-hover:text-hi"
              >
                {String(indice + 1)}
              </span>
              <h3 className="mt-6 font-display text-h3 font-semibold text-hi">{item.titulo}</h3>
              <p className="mt-3 text-mid">{item.apoio}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal
          atraso={0.1}
          className="mt-10 flex flex-col gap-6 md:mt-14 md:flex-row md:items-center md:justify-between md:gap-10"
        >
          <div className="flex items-center gap-4">
            <Losango className="size-2 text-low" />
            <span className="w-16 border-t border-hi/30" />
          </div>
          <Botao href={linkDoCta(dados.cta)} externo variante="contorno" className="self-start">
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
