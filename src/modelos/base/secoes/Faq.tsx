import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Acordeao } from "@/ui/Acordeao";
import { Botao } from "@/ui/Botao";
import { Reveal } from "@/ui/Reveal";
import { TituloSecao } from "@/ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"faq"> };

/** As mesmas perguntas alimentam o acordeão e o FAQPage do JsonLd. */
export function Faq({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
            <Botao href={linkDoCta(dados.cta)} externo variante="secundario" className="mt-8">
              {dados.cta.rotulo}
            </Botao>
          </div>
        </Reveal>
        <Reveal atraso={0.1}>
          <Acordeao itens={dados.perguntas} />
        </Reveal>
      </div>
    </section>
  );
}
