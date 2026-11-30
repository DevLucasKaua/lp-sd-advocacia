import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Parallax } from "@/ui/Parallax";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Duotone } from "../ui/Duotone";

type Props = { id: string; dados: DadosDe<"destaque"> };

/**
 * Banner de citação: cartão escuro de canto largo, mais largo que o
 * contêiner da página, com a foto de apoio atrás de um véu de tinta e a
 * frase em Bodoni itálico. A foto some abaixo de 480px para priorizar a
 * legibilidade.
 */
export function Destaque({ id, dados }: Props) {
  const fundo = conteudo.imagens.apoio[1] ?? conteudo.imagens.apoio[0] ?? conteudo.imagens.hero;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="py-14 md:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <div className="ls-escuro relative overflow-hidden rounded-3xl p-8 md:p-12 lg:p-16">
            <Parallax amplitude={4} className="absolute inset-0 hidden min-[480px]:block">
              <Duotone
                imagem={fundo}
                sizes="(min-width: 1280px) 1280px, 100vw"
                className="h-full w-full"
                veu="fundo"
                opacidade={0.7}
              />
            </Parallax>

            <div className="relative z-10">
              <span aria-hidden className="font-display text-5xl leading-none text-(--ls-sand)">
                &ldquo;
              </span>
              <h2
                id={`${id}-titulo`}
                className="mt-4 max-w-4xl font-display text-[clamp(1.375rem,1rem_+_2vw,2.25rem)] leading-[1.35] font-medium text-hi italic"
              >
                {dados.frase}
              </h2>
              {dados.apoio ? <p className="mt-6 max-w-2xl text-mid">{dados.apoio}</p> : null}
              <Botao href={linkDoCta(dados.cta)} externo className="mt-8">
                {dados.cta.rotulo}
              </Botao>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
