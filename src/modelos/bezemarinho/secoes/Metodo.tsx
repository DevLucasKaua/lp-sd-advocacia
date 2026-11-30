import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { BotaoConversa } from "../ui/BotaoConversa";
import { CabecalhoSecao } from "../ui/CabecalhoSecao";

type Props = { id: string; dados: DadosDe<"metodo"> };

/** Etapas numeradas em cartões brancos, com o número em disco de ameixa. */
export function Metodo({ id, dados }: Props) {
  const n = dados.etapas.length;
  const colunas =
    n === 3 ? "lg:grid-cols-3" : n === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3 xl:grid-cols-5";
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <CabecalhoSecao id={id} rotulo="Passo a passo" titulo={dados.titulo} />
        </Reveal>
        <RevealGroup como="ol" className={`mt-12 grid gap-5 sm:grid-cols-2 ${colunas}`}>
          {dados.etapas.map((etapa, indice) => (
            <RevealItem key={etapa.titulo} como="li">
              <article className="flex h-full flex-col rounded-cartao border border-hi/8 bg-panel p-6 shadow-[0_2px_10px_rgb(62_42_57/0.05)] transition-[transform,box-shadow] duration-300 ease-dvsy hover:-translate-y-1 hover:shadow-[0_20px_48px_rgb(62_42_57/0.12)]">
                <span
                  aria-hidden
                  className="grid size-11 place-items-center rounded-full border border-(--bm-champagne)/30 bg-(--bm-plum) text-small font-extrabold text-(--bm-champagne)"
                >
                  {String(indice + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-h3 text-hi">{etapa.titulo}</h3>
                <p className="mt-2 text-small text-mid">{etapa.descricao}</p>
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
