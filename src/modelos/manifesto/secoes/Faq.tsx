import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Palavras } from "../ui/Palavras";
import { Perguntas } from "../ui/Perguntas";
import { Rotulo } from "../ui/Rotulo";

type Props = { id: string; dados: DadosDe<"faq"> };

/** Dúvidas: título preso à esquerda, acordeão de fios finos à direita. */
export function Faq({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative border-t border-line bg-canvas py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[1680px] gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          {dados.eyebrow ? <Rotulo>{dados.eyebrow}</Rotulo> : null}
          <h2 id={`${id}-titulo`} className="mf-titulo mt-6">
            <Palavras texto={dados.titulo} />
          </h2>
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
