import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Acordeao } from "@/ui/Acordeao";
import { Reveal } from "@/ui/Reveal";
import { BotaoConversa } from "../ui/BotaoConversa";
import { CabecalhoSecao } from "../ui/CabecalhoSecao";

type Props = { id: string; dados: DadosDe<"faq"> };

/** Acordeão dentro de um cartão branco centrado; as perguntas também alimentam o FAQPage do JsonLd. */
export function Faq({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-carbon py-16 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <CabecalhoSecao id={id} rotulo="Perguntas frequentes" titulo={dados.titulo} />
        </Reveal>
        <Reveal atraso={0.1} className="mx-auto mt-12 max-w-[840px]">
          <div className="rounded-[22px] border border-hi/8 bg-panel px-6 pt-2 pb-2 shadow-[0_2px_10px_rgb(62_42_57/0.05)] sm:px-10">
            <Acordeao itens={dados.perguntas} />
          </div>
        </Reveal>
        <Reveal atraso={0.15} className="mt-10 flex justify-center">
          <BotaoConversa href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</BotaoConversa>
        </Reveal>
      </div>
    </section>
  );
}
