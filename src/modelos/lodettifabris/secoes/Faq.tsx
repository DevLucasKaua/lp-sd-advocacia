import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { Acordeao } from "../ui/Acordeao";
import { Botao } from "../ui/Botao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"faq"> };

/** Título centrado e acordeão em coluna única. As mesmas perguntas alimentam o JsonLd. */
export function Faq({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 md:py-20 lg:py-28">
      <Reveal className="mx-auto mb-12 max-w-2xl md:mb-16">
        <Titulo id={`${id}-titulo`} centralizado>
          {dados.titulo}
        </Titulo>
      </Reveal>
      <div className="mx-auto max-w-3xl">
        <Acordeao itens={dados.perguntas} />
        <Reveal className="mt-10 flex justify-center">
          <Botao href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</Botao>
        </Reveal>
      </div>
    </section>
  );
}
