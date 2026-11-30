import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { Acordeao } from "../ui/Acordeao";
import { Botao } from "../ui/Botao";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"faq"> };

/** Título e CTA de contorno à esquerda; acordeão editorial à direita. As mesmas perguntas alimentam o FAQPage do JsonLd. */
export function Faq({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="bg-canvas py-14 md:py-20 lg:py-28">
      <div className="gutter mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
            <Botao href={linkDoCta(dados.cta)} externo variante="contorno" className="mt-8">
              {dados.cta.rotulo}
            </Botao>
          </div>
        </Reveal>
        <Acordeao itens={dados.perguntas} />
      </div>
    </section>
  );
}
