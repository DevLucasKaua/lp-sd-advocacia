import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Figura } from "@/ui/Figura";
import { Parallax } from "@/ui/Parallax";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"sobre"> };

/**
 * Retrato 4:5 sobre a tinta, com degradê na base e legenda com nome e
 * tratamento; texto à direita, selo com a OAB e o CTA. Sem numeral.
 */
export function Sobre({ id, dados }: Props) {
  const { advogado } = conteudo.escritorio;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter bg-carbon py-14 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-14">
          <Reveal className="mx-auto w-full max-w-sm lg:mx-0 lg:w-2/5 lg:max-w-none">
            <figure className="relative aspect-[4/5] overflow-hidden rounded-md border border-line bg-(--color-tinta)">
              <Parallax amplitude={4} className="absolute inset-0">
                <Figura
                  imagem={conteudo.imagens.retrato}
                  sizes="(min-width: 1024px) 40vw, 24rem"
                  className="object-top"
                />
              </Parallax>
              <span aria-hidden className="fj-fio absolute top-6 left-6 h-px w-16" />
              <span
                aria-hidden
                className="fj-retrato-veu pointer-events-none absolute inset-x-0 bottom-0 h-2/5"
              />
              <figcaption className="absolute bottom-6 left-6 flex flex-col gap-1">
                <span className="font-display text-[1.5rem] leading-none font-semibold text-(--color-tinta-hi)">
                  {advogado.nome}
                </span>
                <span className="text-[12px] tracking-[0.14em] text-(--color-tinta-hi)/70 uppercase">
                  {advogado.tratamento}
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:w-3/5">
            <Reveal>
              <TituloSecao id={id} semNumero>
                {dados.titulo}
              </TituloSecao>
            </Reveal>

            <div className="mt-6 space-y-4">
              {dados.paragrafos.map((paragrafo, indice) => (
                <Reveal key={paragrafo.slice(0, 40)} atraso={0.08 * (indice + 1)}>
                  <p className="text-mid">{paragrafo}</p>
                </Reveal>
              ))}
            </div>

            <Reveal atraso={0.3}>
              <p className="mt-6 inline-flex rounded-full border border-hi/20 px-4 py-2 text-[13px] tracking-[0.06em] text-mid">
                {OAB}
                {advogado.tempoExperiencia ? ` · ${advogado.tempoExperiencia}` : ""}
              </p>
            </Reveal>

            <Reveal atraso={0.4}>
              <div className="mt-8">
                <Botao href={linkDoCta(dados.cta)} externo>
                  {dados.cta.rotulo}
                </Botao>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
