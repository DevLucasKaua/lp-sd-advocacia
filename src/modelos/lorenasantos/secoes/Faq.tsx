import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Acordeao } from "@/ui/Acordeao";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"faq"> };

/** Título fixo à esquerda e o acordeão do motor à direita, em fios de tinta. */
export function Faq({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="py-14 md:py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:px-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
            <Botao href={linkDoCta(dados.cta)} externo className="mt-8">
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
