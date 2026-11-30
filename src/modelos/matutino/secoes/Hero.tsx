import { conteudo, ID_HERO, linkDoCta, NAV, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Listras } from "../ui/Listras";
import { Magnetico } from "../ui/Magnetico";
import { Palavras } from "../ui/Palavras";

type Props = { id: string; dados: DadosDe<"hero"> };

/**
 * Hero em grafite com a foto de corpo inteiro do advogado. No desktop a foto
 * ocupa a coluna da direita numa moldura com fio de prata deslocado; no
 * celular ela vira o fundo e o texto assenta embaixo, sobre um degradê. O
 * título sobe palavra por palavra; a foto nasce visível (LCP) e só assenta.
 * Embaixo, a faixa contínua com as áreas.
 */
export function Hero({ id, dados }: Props) {
  const { hero } = conteudo.imagens;
  const { escritorio, contato } = conteudo;
  const praca = contato.endereco ? `${contato.endereco.cidade}/${contato.endereco.uf}` : null;
  // primeiro destino do menu que não seja o próprio hero
  const proxima = NAV.find((item) => item.href !== `#${ID_HERO}`);
  const areas = escritorio.areas;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="mt-grao relative isolate flex min-h-svh flex-col overflow-hidden bg-canvas"
    >
      {/* brilho frio atrás do título */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-1/3 -left-1/4 -z-10 size-[70vw] rounded-full bg-[radial-gradient(closest-side,var(--mt-brilho),transparent)]"
      />

      <div className="gutter relative z-10 mx-auto grid w-full max-w-[1500px] flex-1 items-end gap-10 pt-28 pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pt-32 lg:pb-16">
        <div className="max-w-[46rem]">
          <Reveal>
            <p className="micro flex flex-wrap items-center gap-x-4 gap-y-2 text-mid">
              <span aria-hidden className="h-px w-10 bg-line-2" />
              <span>{areas[0]}</span>
              {praca ? (
                <span className="hidden items-center gap-x-4 sm:inline-flex">
                  <span aria-hidden className="size-1 rounded-full bg-low" />
                  <span>{praca}</span>
                </span>
              ) : null}
            </p>
          </Reveal>

          <h1
            id={`${id}-titulo`}
            className="mt-7 font-display text-[clamp(2.4rem,0.9rem+4.6vw,5rem)] leading-[1.02] tracking-[-0.01em] text-hi"
          >
            <span className="block whitespace-nowrap">
              <Palavras texto={dados.tituloLinhaUm} atraso={0.15} />
            </span>
            {dados.tituloLinhaDois ? (
              <span className="block whitespace-nowrap">
                <Palavras texto={dados.tituloLinhaDois} atraso={0.45} classePalavra="mt-prata" />
              </span>
            ) : null}
          </h1>

          <Reveal atraso={0.6}>
            <p className="mt-7 max-w-[34rem] text-lead text-mid">{dados.subtitulo}</p>
          </Reveal>

          <Reveal atraso={0.75}>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Magnetico>
                <Botao href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</Botao>
              </Magnetico>
              {proxima ? (
                <a
                  href={proxima.href}
                  className="link-regua micro inline-flex min-h-11 items-center text-hi"
                  style={{ "--regua-offset": "0.5rem" } as React.CSSProperties}
                >
                  {proxima.rotulo}
                </a>
              ) : null}
            </div>
          </Reveal>

          <Reveal atraso={0.9}>
            <p className="micro mt-10 text-low">
              {escritorio.advogado.nome} · {OAB}
            </p>
          </Reveal>
        </div>

        {/* uma foto só: fundo no celular, moldura em arco no desktop */}
        <div className="absolute inset-0 -z-10 lg:relative lg:inset-auto lg:z-auto lg:justify-self-end">
          <div
            aria-hidden
            className="absolute -inset-y-6 -right-6 left-6 hidden rounded-t-[999px] border border-line-2 lg:block"
          />
          <div className="relative h-full w-full overflow-hidden bg-panel lg:aspect-[4/5] lg:h-auto lg:w-[min(34vw,520px)] lg:rounded-t-[999px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={srcDe(hero)}
              srcSet={srcSetDe(hero)}
              sizes="(min-width: 1024px) 34vw, 100vw"
              alt={hero.alt}
              width={hero.maior}
              height={hero.altura}
              decoding="async"
              fetchPriority="high"
              loading="eager"
              className="mt-assenta h-full w-full object-cover object-[50%_12%]"
            />
            <div aria-hidden className="mt-veu-hero absolute inset-0" />
          </div>
          <Listras
            className="absolute -bottom-10 -left-20 hidden h-48 w-36 text-hi/70 lg:block"
            atraso={0.8}
          />
        </div>
      </div>

      {/* faixa contínua com as áreas */}
      <div className="relative z-10 overflow-hidden border-y border-line bg-canvas/70 py-5 backdrop-blur-sm">
        <div aria-hidden className="mt-faixa flex w-max">
          {[0, 1].map((copia) => (
            <ul key={copia} className="flex shrink-0 items-center">
              {[...areas, ...areas].map((area, i) => (
                <li
                  key={`${copia}-${i}`}
                  className="flex items-center gap-10 pr-10 font-display text-[1.15rem] tracking-[0.12em] whitespace-nowrap text-mid uppercase"
                >
                  {area}
                  <span className="size-1.5 rotate-45 bg-low" />
                </li>
              ))}
            </ul>
          ))}
        </div>
        <p className="sr-only">{areas.join(", ")}</p>
      </div>
    </section>
  );
}
