import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Palavras } from "../ui/Palavras";
import { Perguntas } from "../ui/Perguntas";
import { Rotulo } from "../ui/Rotulo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"faq"> };

/** Faixa de papel: título e botão presos à esquerda, perguntas em acordeão à direita. */
export function Faq({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "Dúvidas");
  return (
    <section
      id={id}
      data-papel
      aria-labelledby={`${id}-titulo`}
      className="gutter relative py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Rotulo numero={numero}>{rotulo}</Rotulo>
          </Reveal>
          <h2 id={`${id}-titulo`} className="mt-7 max-w-[14ch] font-display text-h2 text-hi">
            <Palavras texto={dados.titulo} />
          </h2>
          <Reveal>
            <Botao href={linkDoCta(dados.cta)} className="mt-10">
              {dados.cta.rotulo}
            </Botao>
          </Reveal>
        </div>
        <Perguntas itens={dados.perguntas} />
      </div>
    </section>
  );
}
