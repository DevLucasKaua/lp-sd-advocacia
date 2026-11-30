import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { FundoImagem } from "@/ui/FundoImagem";
import { BotaoConversa } from "../ui/BotaoConversa";
import { Check, Escudo } from "../ui/Icones";
import { Retrato } from "../ui/Retrato";

type Props = { id: string; dados: DadosDe<"hero"> };

/**
 * Hero em duas colunas sobre gradiente de ameixa: texto à esquerda (pílula,
 * h1 com a segunda linha em champanhe, subtítulo, frentes em fichas com
 * check, botão verde) e o retrato em cartão 4:5 com a placa de nome e OAB.
 * Server component: o h1 e a foto são o LCP e nada aqui nasce invisível.
 */
export function Hero({ id, dados }: Props) {
  const { escritorio, contato, imagens } = conteudo;
  const { advogado } = escritorio;
  const etiqueta = advogado.tempoExperiencia ?? escritorio.areas[0];
  const frentes = escritorio.areas.slice(0, 4);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="bm-fundo-hero relative overflow-hidden pt-26 pb-14 text-(--bm-luz) sm:pt-32 sm:pb-20 lg:flex lg:min-h-[100svh] lg:items-center"
    >
      {/* A cena do escritório entra como textura discreta sob o gradiente de
          ameixa: é a imagem que o layout pré-carrega, e o LCP dela é o mesmo. */}
      <div aria-hidden className="absolute inset-0 opacity-[0.16] mix-blend-luminosity">
        <FundoImagem imagem={imagens.hero} prioritario camada="nenhum" />
      </div>
      <div
        aria-hidden
        className="bm-halo pointer-events-none absolute -top-24 -right-24 size-[450px] rounded-full"
      />

      <div className="gutter relative mx-auto w-full max-w-[1180px]">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-(--bm-champagne)/30 bg-(--bm-champagne)/15 px-4 py-1.5 text-[0.775rem] font-bold tracking-[0.08em] text-(--bm-champagne) uppercase">
              <span aria-hidden className="bm-ponto size-1.75 rounded-full bg-accent" />
              {etiqueta}
            </p>

            <h1 id={`${id}-titulo`} className="mt-5 text-display text-(--bm-luz)">
              <span className="block">{dados.tituloLinhaUm}</span>
              {dados.tituloLinhaDois ? (
                <span className="block text-(--bm-champagne)">{dados.tituloLinhaDois}</span>
              ) : null}
            </h1>

            <p className="mt-5 max-w-[56ch] text-lead text-(--bm-luz-mid)">{dados.subtitulo}</p>

            <ul className="mt-8 grid gap-2.5 min-[540px]:grid-cols-2">
              {frentes.map((frente) => (
                <li
                  key={frente}
                  className="flex min-h-11 items-center gap-2.5 rounded-cartao border border-white/10 bg-white/6 px-3.5 py-2 text-small font-semibold text-(--bm-luz)"
                >
                  <span className="grid size-5.5 shrink-0 place-items-center rounded-full bg-(--bm-champagne)/20 text-(--bm-champagne)">
                    <Check className="size-3" />
                  </span>
                  {frente}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex max-w-[460px] flex-col gap-3">
              <BotaoConversa href={linkDoCta(dados.cta)} className="w-full">
                {dados.cta.rotulo}
              </BotaoConversa>
              <p className="flex items-center gap-2 text-small text-(--bm-luz-mid)">
                <Escudo className="size-4 shrink-0 text-(--bm-champagne)" />
                {contato.atendimentoOnline
                  ? "Atendimento presencial e online em todo o Brasil"
                  : "Atendimento presencial com hora marcada"}
              </p>
            </div>
          </div>

          <div className="relative aspect-4/5 overflow-hidden rounded-[22px] border border-(--bm-champagne)/25 bg-(--bm-surface) shadow-2xl">
            <Retrato imagem={imagens.retrato} sizes="(min-width: 1024px) 40vw, 100vw" prioritario />
            <div className="absolute inset-x-5 bottom-5 rounded-cartao border border-(--bm-champagne)/30 bg-(--bm-plum-dark)/92 px-4.5 py-3.5 backdrop-blur-md">
              <p className="font-extrabold text-white">
                {advogado.tratamento} {advogado.nome}
              </p>
              <p className="text-small font-semibold text-(--bm-champagne)">
                {OAB} · {escritorio.nomeCurto}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
