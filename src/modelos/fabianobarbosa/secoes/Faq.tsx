import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Acordeao } from "@/ui/Acordeao";
import { Reveal } from "@/ui/Reveal";
import { Pilula } from "../ui/Pilula";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"faq"> };

/** FAQ centrado e estreito da origem. As mesmas perguntas alimentam o FAQPage do JsonLd. */
export function Faq({ id, dados }: Props) {
  return (
    <Secao id={id} largura="estreita">
      <Reveal>
        <Titulo id={id} centrado>
          {dados.titulo}
        </Titulo>
      </Reveal>
      <Reveal atraso={0.1} className="mt-11 sm:mt-14">
        <Acordeao itens={dados.perguntas} />
      </Reveal>
      <Reveal className="mt-10 text-center">
        <Pilula href={linkDoCta(dados.cta)} externo variante="secundario">
          {dados.cta.rotulo}
        </Pilula>
      </Reveal>
    </Secao>
  );
}
