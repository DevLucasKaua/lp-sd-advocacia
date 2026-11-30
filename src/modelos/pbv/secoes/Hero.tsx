import { conteudo, ID_HERO, linkDoCta, NAV } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { CarimboDoEscritorio } from "../ui/CarimboDoEscritorio";
import { Deslize } from "../ui/Deslize";
import { Magnetico } from "../ui/Magnetico";
import { MarcaDagua } from "../ui/MarcaDagua";
import { Palavras } from "../ui/Palavras";
import { Pilha } from "../ui/Pilha";
import { Selo } from "../ui/Selo";
import { ehEquipe } from "../ui/equipe";

type Props = { id: string; dados: DadosDe<"hero"> };

/**
 * Grafite como os slides escuros das artes de origem: a primeira linha do título em Montserrat
 * pesada, caixa alta, palavra por palavra; a segunda dentro do selo
 * off-white inclinado ("QUEM AINDA TEM DIREITO?"). À direita a foto da
 * equipe (imagens.hero) num cartão com um cartão greige torto atrás, que gira na rolagem,
 * e o carimbo oval da assinatura. "direito" em caligrafia corre no fundo.
 * Embaixo, a faixa de tinta com as áreas.
 */
export function Hero({ id, dados }: Props) {
  const { hero } = conteudo.imagens;
  const { escritorio, contato } = conteudo;
  const praca = contato.endereco ? `${contato.endereco.cidade}/${contato.endereco.uf}` : null;
  // o segundo link leva à equipe quando as credenciais são pessoas; senão,
  // ao primeiro destino do menu depois do hero
  const credenciais = conteudo.secoes.find((s) => s.tipo === "credenciais");
  const segundo =
    credenciais && ehEquipe(credenciais.dados.itens)
      ? { href: `#${credenciais.id}`, rotulo: "Conhecer a equipe" }
      : NAV.find((item) => item.href !== `#${ID_HERO}`);
  const areas = escritorio.areas;

  return (
    <section
      id={id}
      data-grafite
      aria-labelledby={`${id}-titulo`}
      className="relative isolate flex min-h-svh flex-col overflow-hidden"
    >
      <MarcaDagua
        palavra="direito"
        className="absolute inset-x-0 bottom-16 -z-10 text-hi/[0.045]"
      />

      <div className="gutter relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-14 pt-28 pb-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pt-32 lg:pb-20">
        <div>
          <Reveal>
            <p className="micro flex flex-wrap items-center gap-x-3 gap-y-2 tracking-[0.2em] text-low">
              <span>{escritorio.nomeCurto}</span>
              {praca ? (
                <>
                  <span aria-hidden className="h-[2px] w-6 rounded-full bg-[var(--pb-bronze)]" />
                  <span>{praca}</span>
                </>
              ) : null}
            </p>
          </Reveal>

          <h1
            id={`${id}-titulo`}
            className="mt-7 font-display text-display font-extrabold tracking-[-0.025em] text-hi uppercase"
          >
            <span className="block">
              <Palavras texto={dados.tituloLinhaUm} atraso={0.15} />
            </span>
            {dados.tituloLinhaDois ? (
              <span className="mt-3 block text-[0.62em] sm:mt-4">
                <Selo variante="caixa" inclinacao={-2.5} atraso={0.75}>
                  {dados.tituloLinhaDois}
                </Selo>
              </span>
            ) : null}
          </h1>

          <Reveal atraso={0.6}>
            <p className="mt-8 max-w-[34rem] text-lead font-light text-mid">{dados.subtitulo}</p>
          </Reveal>

          <Reveal atraso={0.75}>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Magnetico>
                <Botao href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</Botao>
              </Magnetico>
              {segundo ? (
                <a
                  href={segundo.href}
                  className="link-regua inline-flex min-h-11 items-center text-[0.95rem] font-medium text-hi"
                  style={{ "--regua-offset": "0.4rem" } as React.CSSProperties}
                >
                  {segundo.rotulo}
                </a>
              ) : null}
            </div>
          </Reveal>
        </div>

        {/* foto da equipe em cartão, com o cartão greige torto atrás */}
        <div className="relative mx-auto w-full max-w-[470px] lg:mr-0">
          <Pilha fundo="rounded-[22px] bg-[var(--pb-greige)]" lado="direita">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-carbon shadow-[0_40px_80px_-40px_rgb(0_0_0/0.7)]">
              <Deslize distancia={28} className="absolute inset-x-0 -inset-y-[6%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={srcDe(hero)}
                  srcSet={srcSetDe(hero)}
                  sizes="(min-width: 1024px) 470px, 90vw"
                  alt={hero.alt}
                  width={hero.maior}
                  height={hero.altura}
                  decoding="async"
                  fetchPriority="high"
                  loading="eager"
                  className="pb-assenta h-full w-full object-cover object-[50%_20%]"
                />
              </Deslize>
            </div>
          </Pilha>
          <CarimboDoEscritorio
            tom="escuro"
            className="absolute -bottom-8 -left-4 h-[84px] w-[182px] drop-shadow-[0_14px_22px_rgb(0_0_0/0.35)] sm:-left-14 sm:h-[104px] sm:w-[226px]"
          />
        </div>
      </div>

      {/* faixa de tinta com as áreas */}
      <div data-tinta className="relative z-10 overflow-hidden py-4">
        <div aria-hidden className="pb-faixa flex w-max">
          {[0, 1].map((copia) => (
            <ul key={copia} className="flex shrink-0 items-center">
              {[...areas, ...areas, ...areas].map((area, i) => (
                <li
                  key={`${copia}-${i}`}
                  className="flex items-center gap-8 pr-8 text-[1.05rem] whitespace-nowrap text-hi uppercase"
                >
                  <NomeDaArea area={area} />
                  <span className="size-2 rotate-45 bg-[var(--pb-bronze)]" />
                </li>
              ))}
            </ul>
          ))}
        </div>
        <p className="sr-only">{escritorio.areas.join(", ")}</p>
      </div>
    </section>
  );
}

/** "Direito" fino e a matéria pesada, como nas artes; outro nome vai inteiro pesado. */
function NomeDaArea({ area }: { area: string }) {
  const materia = area.match(/^Direito (.+)$/)?.[1];
  if (!materia) return <span className="font-extrabold">{area}</span>;
  return (
    <span>
      <span className="font-light">Direito </span>
      <span className="font-extrabold">{materia}</span>
    </span>
  );
}
