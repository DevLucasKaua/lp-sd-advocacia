import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { CarimboDoEscritorio } from "../ui/CarimboDoEscritorio";
import { Palavras } from "../ui/Palavras";
import { RevelaClip } from "../ui/RevelaClip";
import { Rotulo } from "../ui/Rotulo";
import { TextoAceso } from "../ui/TextoAceso";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"sobre"> };

/**
 * O retrato (imagens.retrato) à esquerda, o painel off-white avançando
 * sobre ela e a faixa de tinta embaixo do painel. A foto abre de cima para
 * baixo e corre em parallax; o primeiro parágrafo acende com a rolagem.
 */
export function Sobre({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "O escritório");
  const { retrato } = conteudo.imagens;
  const [abertura, ...resto] = dados.paragrafos;
  const fecho = resto.length > 1 ? resto[resto.length - 1] : null;
  const meio = fecho ? resto.slice(0, -1) : resto;

  return (
    <section
      id={id}
      data-greige
      aria-labelledby={`${id}-titulo`}
      className="gutter relative isolate overflow-hidden py-24 sm:py-36"
    >
      <div className="mx-auto grid max-w-[1440px] items-center lg:grid-cols-12">
        <div className="relative lg:col-span-5 lg:col-start-1 lg:row-start-1">
          <RevelaClip className="aspect-[4/5] rounded-[22px] bg-carbon">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={srcDe(retrato)}
              srcSet={srcSetDe(retrato)}
              sizes="(min-width: 1024px) 40vw, 92vw"
              alt={retrato.alt}
              width={retrato.maior}
              height={retrato.altura}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[50%_20%]"
            />
          </RevelaClip>
          <CarimboDoEscritorio
            tom="escuro"
            className="absolute -top-8 -right-2 z-10 h-[80px] w-[172px] drop-shadow-[0_14px_22px_rgb(0_0_0/0.25)] lg:hidden"
          />
        </div>

        <div className="relative z-10 -mt-14 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:mt-0 lg:-ml-[14%]">
          <Reveal>
            <div
              data-papel
              className="ml-4 rounded-[22px] shadow-[0_40px_80px_-40px_rgb(10_16_22/0.5)] sm:ml-10 lg:ml-0"
            >
              <div className="p-8 sm:p-12 lg:p-14">
                <Rotulo numero={numero}>{rotulo}</Rotulo>
                <h2
                  id={`${id}-titulo`}
                  className="mt-7 max-w-[18ch] font-display text-h2 font-light tracking-[-0.02em] text-hi"
                >
                  <Palavras texto={dados.titulo} />
                </h2>
                <TextoAceso
                  texto={abertura}
                  className="mt-8 max-w-[44ch] text-[clamp(1.2rem,1rem+0.7vw,1.5rem)] leading-[1.45] font-medium text-hi"
                />
                {meio.map((p) => (
                  <p key={p.slice(0, 24)} className="mt-6 max-w-[56ch] font-light text-mid">
                    {p}
                  </p>
                ))}
              </div>
              {fecho ? (
                <div
                  data-tinta
                  className="flex flex-col gap-8 rounded-b-[22px] p-8 sm:p-12 lg:flex-row lg:items-end lg:justify-between lg:px-14"
                >
                  <p className="max-w-[48ch] font-light text-mid">{fecho}</p>
                  <Botao href={linkDoCta(dados.cta)} className="shrink-0">
                    {dados.cta.rotulo}
                  </Botao>
                </div>
              ) : (
                <div className="px-8 pb-10 sm:px-12 lg:px-14">
                  <Botao href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</Botao>
                </div>
              )}
            </div>
          </Reveal>
          <CarimboDoEscritorio
            tom="escuro"
            className="absolute -top-12 -right-6 hidden h-[104px] w-[226px] drop-shadow-[0_14px_22px_rgb(0_0_0/0.25)] lg:block"
          />
        </div>
      </div>
    </section>
  );
}
