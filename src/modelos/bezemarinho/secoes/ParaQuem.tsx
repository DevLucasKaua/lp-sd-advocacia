import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { BotaoConversa } from "../ui/BotaoConversa";
import { CabecalhoSecao } from "../ui/CabecalhoSecao";
import { Check } from "../ui/Icones";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/**
 * Situações concretas em cartões brancos com o check terracota das fichas da
 * origem, e um botão verde centrado no fim.
 */
export function ParaQuem({ id, dados }: Props) {
  const n = dados.situacoes.length;
  const colunas = n === 4 ? "lg:grid-cols-2 xl:grid-cols-4" : "lg:grid-cols-3";
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-carbon py-16 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <CabecalhoSecao id={id} rotulo="Situações comuns" titulo={dados.titulo} />
        </Reveal>
        <RevealGroup como="ul" className={`mt-12 grid gap-5 sm:grid-cols-2 ${colunas}`}>
          {dados.situacoes.map((item) => (
            <RevealItem key={item.titulo} como="li">
              <article className="flex h-full gap-3.5 rounded-cartao border border-hi/8 bg-panel p-6 shadow-[0_2px_10px_rgb(62_42_57/0.05)] transition-[transform,box-shadow] duration-300 ease-dvsy hover:-translate-y-1 hover:shadow-[0_20px_48px_rgb(62_42_57/0.12)]">
                <span
                  aria-hidden
                  className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-(--bm-terracotta)/15 text-(--bm-terracotta-texto)"
                >
                  <Check className="size-4" />
                </span>
                <div>
                  <h3 className="text-h3 text-hi">{item.titulo}</h3>
                  <p className="mt-2 text-small text-mid">{item.apoio}</p>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal atraso={0.1} className="mt-10 flex justify-center">
          <BotaoConversa href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</BotaoConversa>
        </Reveal>
      </div>
    </section>
  );
}
