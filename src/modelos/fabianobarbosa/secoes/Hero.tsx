import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { FundoImagem } from "@/ui/FundoImagem";
import { WhatsApp } from "@/ui/Icones";
import { Parallax } from "@/ui/Parallax";
import { SetaBaixo } from "../ui/Icones";
import { Pilula } from "../ui/Pilula";

type Props = { id: string; dados: DadosDe<"hero"> };

/**
 * Hero em duas colunas da origem: texto à esquerda (7/12), retrato em 4:5
 * com moldura prata à direita (5/12), selos de confiança na base do texto.
 * Server component de propósito: h1 e retrato são o LCP e não podem depender
 * da hidratação, então nada aqui nasce com opacidade zero.
 */
export function Hero({ id, dados }: Props) {
  const { advogado, areas } = conteudo.escritorio;
  const { contato } = conteudo;
  const proxima = conteudo.secoes[1]?.id;

  const selos: Array<[string, string]> = [
    [advogado.oab.uf ? `OAB/${advogado.oab.uf}` : "OAB nº", advogado.oab.numero],
    [advogado.tratamento, advogado.tempoExperiencia ?? advogado.nome],
    [
      "Atendimento",
      contato.atendimentoOnline
        ? "Online em todo o Brasil"
        : contato.endereco
          ? `${contato.endereco.cidade}/${contato.endereco.uf}`
          : "Sob agendamento",
    ],
    [areas[0], "Área de atuação"],
  ];

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 sm:pt-24"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-br from-canvas via-carbon to-canvas"
      />
      <Parallax amplitude={8} ancora="topo" className="absolute inset-0">
        <div aria-hidden className="fb-halo-hero absolute inset-0 opacity-55" />
        <div aria-hidden className="fb-grade absolute inset-0 opacity-25" />
      </Parallax>

      <div className="gutter relative mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h1 id={`${id}-titulo`} className="text-display text-hi">
              <span className="block">{dados.tituloLinhaUm}</span>
              {dados.tituloLinhaDois ? (
                <span className="fb-prata block sm:mt-2">{dados.tituloLinhaDois}</span>
              ) : null}
            </h1>

            <p className="mt-6 max-w-xl text-lead font-light text-mid sm:mt-8">{dados.subtitulo}</p>

            <div className="mt-8 flex flex-col gap-3.5 sm:mt-10 sm:flex-row sm:gap-4">
              <Pilula href={linkDoCta(dados.cta)} externo icone={<WhatsApp className="size-5" />}>
                {dados.cta.rotulo}
              </Pilula>
              {proxima ? (
                <Pilula
                  href={`#${proxima}`}
                  variante="secundario"
                  iconeFim={<SetaBaixo className="size-4" />}
                >
                  Conhecer o atendimento
                </Pilula>
              ) : null}
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-5 border-t border-line pt-7 sm:mt-12 sm:grid-cols-4 sm:gap-6 sm:pt-8">
              {selos.map(([grande, pequeno]) => (
                <div key={grande}>
                  <dt className="font-display text-lg text-hi">{grande}</dt>
                  <dd className="micro mt-1 text-low">{pequeno}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[22rem] sm:max-w-md lg:max-w-none">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-[1.75rem] border border-hi/10 bg-linear-to-br from-hi/5 to-transparent sm:-inset-4"
              />
              <figure className="relative aspect-4/5 overflow-hidden rounded-[1.25rem] shadow-2xl shadow-black/70 ring-1 ring-hi/15">
                <FundoImagem
                  imagem={conteudo.imagens.hero}
                  prioritario
                  camada="nenhum"
                  posicao="object-top"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-canvas/90 via-canvas/40 to-transparent"
                />
                <figcaption className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] rounded-xl border border-hi/15 bg-canvas/70 px-4 py-3 backdrop-blur-md sm:bottom-5 sm:left-5 sm:px-5 sm:py-3.5">
                  <p className="font-display text-lg leading-tight text-hi sm:text-xl">
                    {advogado.nome}
                  </p>
                  <p className="micro mt-1 text-mid">
                    {advogado.tratamento} · {OAB}
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
