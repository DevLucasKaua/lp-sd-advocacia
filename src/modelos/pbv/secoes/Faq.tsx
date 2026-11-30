import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Palavras } from "../ui/Palavras";
import { Perguntas } from "../ui/Perguntas";
import { Rotulo } from "../ui/Rotulo";
import { Selo } from "../ui/Selo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"faq"> };

/** Greige: título preso à esquerda e as perguntas em acordeão à direita. */
export function Faq({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "Dúvidas");
  return (
    <section id={id} data-greige aria-labelledby={`${id}-titulo`} className="gutter py-24 sm:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Rotulo numero={numero}>{rotulo}</Rotulo>
          </Reveal>
          <h2
            id={`${id}-titulo`}
            className="mt-7 max-w-[14ch] font-display text-h2 font-light tracking-[-0.02em] text-hi"
          >
            <Palavras texto={dados.titulo} />
          </h2>
          <p className="mt-6 text-[clamp(1.5rem,1.2rem+1vw,2.1rem)]">
            <Selo inclinacao={-2.5}>sem juridiquês.</Selo>
          </p>
          <Reveal>
            <Botao href={linkDoCta(dados.cta)} variante="contorno" className="mt-10">
              {dados.cta.rotulo}
            </Botao>
          </Reveal>
        </div>
        <Perguntas itens={dados.perguntas} />
      </div>
    </section>
  );
}
