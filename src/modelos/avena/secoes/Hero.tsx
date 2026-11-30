import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { Botao } from "../ui/Botao";
import { EstiloAvena } from "../ui/EstiloAvena";
import { Selo } from "../ui/Selo";
import { Palavras, Rubrica } from "../ui/Texto";

type Props = { id: string; dados: DadosDe<"hero"> };

/**
 * Capa em veludo: o título grande em serifa condensada à esquerda e a foto
 * do hero num arco à direita, com o selo de cera na borda. Server
 * component: o h1 entra por máscara só com CSS e a foto abre por recorte,
 * os dois sem esperar a hidratação. Também é aqui que entram as cores da
 * marca (EstiloAvena), já que o hero existe em toda página.
 */
export function Hero({ id, dados }: Props) {
  const foto = conteudo.imagens.hero;
  const linhas = [dados.tituloLinhaUm, dados.tituloLinhaDois, dados.tituloLinhaTres].filter(
    (l): l is string => Boolean(l),
  );
  let contagem = 0;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-tom="veludo"
      className="grao relative overflow-hidden bg-canvas"
    >
      <EstiloAvena />
      <div className="gutter mx-auto grid min-h-[100svh] max-w-[1600px] gap-12 pt-28 pb-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-16 lg:pt-32 lg:pb-16">
        <div className="mascara-carga flex flex-col justify-end">
          {dados.eyebrow ? <Rubrica className="mb-5 sm:mb-7">{dados.eyebrow}</Rubrica> : null}

          <h1 id={`${id}-titulo`} className="display text-hi">
            {linhas.map((linha) => {
              const inicio = contagem;
              contagem += linha.split(/\s+/).length;
              return (
                <span key={linha} className="block">
                  <Palavras texto={linha} inicio={inicio} enfase={dados.enfase} />
                </span>
              );
            })}
          </h1>

          <p className="mt-8 max-w-[46ch] text-lead text-mid sm:mt-10">{dados.subtitulo}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3 sm:mt-10">
            <Botao href={linkDoCta(dados.cta)} externo whatsapp>
              {dados.cta.rotulo}
            </Botao>
            {dados.ctaSecundario ? (
              <Botao href={`#${dados.ctaSecundario.secao}`} variante="linha">
                {dados.ctaSecundario.rotulo}
              </Botao>
            ) : null}
          </div>

          {dados.fatos ? (
            <dl className="mt-12 grid max-w-[640px] grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-6 sm:mt-12">
              {dados.fatos.map((fato) => (
                <div key={fato.valor}>
                  <dt className="micro text-low">{fato.rotulo}</dt>
                  <dd className="mt-2 font-display text-[2.4rem] leading-none text-hi">
                    {fato.valor}
                  </dd>
                  {fato.legenda ? (
                    <dd className="mt-2 text-[0.95rem] leading-snug text-mid">{fato.legenda}</dd>
                  ) : null}
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        <div className="relative min-h-[420px] lg:min-h-0">
          <div className="recorte-carga absolute inset-0 overflow-hidden rounded-t-[220px] bg-panel">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={srcDe(foto)}
              srcSet={srcSetDe(foto)}
              sizes="(min-width: 1024px) 42vw, 100vw"
              alt={foto.alt}
              width={foto.maior}
              height={foto.altura}
              decoding="async"
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-canvas/45 via-transparent to-transparent"
            />
          </div>
          <Selo
            id="selo-hero"
            className="absolute bottom-10 left-3 size-20 sm:size-24 lg:bottom-16 lg:-left-7"
          />
        </div>
      </div>
    </section>
  );
}
