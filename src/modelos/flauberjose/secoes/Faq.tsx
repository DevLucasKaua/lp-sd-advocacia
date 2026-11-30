import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Acordeao } from "@/ui/Acordeao";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"faq"> };

/** Coluna de leitura estreita com o acordeão; as mesmas perguntas alimentam o FAQPage do JsonLd. */
export function Faq({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter bg-canvas py-14 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <TituloSecao id={id}>{dados.titulo}</TituloSecao>
        </Reveal>

        <Reveal atraso={0.1} className="mt-10 md:mt-14">
          <Acordeao itens={dados.perguntas} />
        </Reveal>

        <Reveal atraso={0.15}>
          <div className="mt-10 flex justify-center">
            <Botao href={linkDoCta(dados.cta)} externo variante="secundario">
              {dados.cta.rotulo}
            </Botao>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
