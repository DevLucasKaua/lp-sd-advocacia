import { conteudo, ID_HERO, linkDoCta, NAV, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { WhatsApp } from "@/ui/Icones";
import { Botao } from "../ui/Botao";
import { palavrasDe } from "../ui/palavras";

type Props = { id: string; dados: DadosDe<"hero"> };

/** Largura média de uma letra da Archivo a 62% e peso 800 em caixa alta (medida: 0,37em a 0,45em conforme as letras; M e W pesam), com folga. Se ainda assim não couber, a linha quebra dentro da própria máscara em vez de ser cortada. */
const LETRA = 0.46;

/**
 * Tamanho da frase-manifesto: a linha mais longa ocupa a largura útil, sem
 * passar de 15svh por linha (a frase inteira cabe na primeira dobra) nem de
 * 12rem. O schema limita cada linha a 26 caracteres, então no pior caso a
 * linha cabe em 375px a ~28px.
 */
function tamanhoDoTitulo(linhas: string[]) {
  const maior = Math.max(...linhas.map((l) => l.length), 8);
  const porLinha = linhas.length >= 3 ? 13 : 16;
  // piso de 1.7rem: linha longa (ex.: pergunta de 39 caracteres) quebra no celular em vez de encolher a frase toda
  return `max(1.7rem, min(calc((100vw - 2 * clamp(1.125rem, 0.5rem + 2.6vw, 3.5rem)) / ${(maior * LETRA).toFixed(2)}), ${porLinha}svh, 12rem))`;
}

/**
 * Hero-manifesto: a frase enorme na display condensada, uma linha por bloco,
 * cada uma subindo de trás da própria máscara (CSS, no primeiro quadro: o
 * LCP não espera hidratação). A foto do advogado fica à direita em cor real,
 * com um halo do acento por trás e o véu que a funde no preto; no celular
 * ela ocupa o alto e a frase assenta sobre a base dela.
 */
export function Hero({ id, dados }: Props) {
  const { hero } = conteudo.imagens;
  const { escritorio, contato } = conteudo;
  const praca =
    dados.praca ?? (contato.endereco ? `${contato.endereco.cidade}/${contato.endereco.uf}` : null);
  const linhas = [dados.tituloLinhaUm, dados.tituloLinhaDois, dados.tituloLinhaTres].filter(
    (l): l is string => Boolean(l),
  );
  // a ênfase pode atravessar linhas: marca por palavra na frase inteira
  const marcadas = palavrasDe(linhas.join(" "), dados.enfase);
  let cursor = 0;
  const porLinha = linhas.map((linha) => {
    const n = linha.split(" ").length;
    const trecho = marcadas.slice(cursor, cursor + n);
    cursor += n;
    return trecho;
  });

  const secundario = dados.ctaSecundario
    ? { rotulo: dados.ctaSecundario.rotulo, href: `#${dados.ctaSecundario.secao}` }
    : (() => {
        const proxima = NAV.find((item) => item.href !== `#${ID_HERO}`);
        return proxima ? { rotulo: proxima.rotulo, href: proxima.href } : null;
      })();

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="mf-grao relative isolate flex min-h-svh flex-col overflow-hidden bg-canvas"
    >
      {/* foto: alto da tela no celular, coluna da direita no desktop */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[64svh] lg:inset-y-0 lg:right-0 lg:left-auto lg:h-full lg:w-[min(48vw,820px)]">
        <div aria-hidden className="mf-luz absolute inset-0" />
        <div className="relative h-full w-full overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={srcDe(hero)}
            srcSet={srcSetDe(hero)}
            sizes="(min-width: 1024px) 48vw, 100vw"
            alt={hero.alt}
            width={hero.maior}
            height={hero.altura}
            decoding="async"
            fetchPriority="high"
            loading="eager"
            className="mf-assenta h-full w-full object-cover object-[50%_18%]"
          />
          <div aria-hidden className="mf-veu-hero absolute inset-0" />
        </div>
      </div>

      <div className="gutter relative z-10 mx-auto flex w-full max-w-[1680px] flex-1 flex-col justify-end pt-28 pb-8 lg:pt-32 lg:pb-12">
        <p
          className="mf-tecnico mf-surge flex flex-wrap items-center gap-x-4 gap-y-2 text-mid"
          style={{ "--atraso": "0.05s" } as React.CSSProperties}
        >
          <span className="text-[color:var(--mf-apoio)]">
            {dados.eyebrow ?? escritorio.areas[0]}
          </span>
          {praca ? (
            <>
              <span aria-hidden className="h-px w-8 bg-line-2" />
              <span>{praca}</span>
            </>
          ) : null}
        </p>

        <h1
          id={`${id}-titulo`}
          className="mf-display mt-5 text-hi"
          style={{ fontSize: tamanhoDoTitulo(linhas) }}
        >
          {porLinha.map((palavras, i) => (
            <span
              key={i}
              className="-mt-[0.16em] block overflow-hidden pt-[0.16em] pb-[0.04em] text-balance"
            >
              <span className="mf-linha block" style={{ "--i": i } as React.CSSProperties}>
                {palavras.map(({ p, enfase }, j) => (
                  <span key={j}>
                    {enfase ? <span className="mf-enfase">{p}</span> : p}
                    {j < palavras.length - 1 ? " " : null}
                  </span>
                ))}
              </span>
              {i < porLinha.length - 1 ? " " : null}
            </span>
          ))}
        </h1>

        <div
          className={`mt-8 grid gap-8 border-t border-line pt-7 lg:mt-10 lg:items-end lg:gap-12 ${
            dados.caminhos
              ? "lg:grid-cols-[minmax(0,30rem)_1fr]"
              : "lg:grid-cols-[minmax(0,34rem)_1fr_auto]"
          }`}
        >
          <div
            className="mf-surge flex max-w-[34rem] flex-col gap-3 text-lead text-mid"
            style={{ "--atraso": "0.55s" } as React.CSSProperties}
          >
            <p>{dados.subtitulo}</p>
            {dados.subtituloDois ? <p>{dados.subtituloDois}</p> : null}
          </div>
          <div
            className="mf-surge flex flex-wrap items-center gap-x-6 gap-y-3"
            style={{ "--atraso": "0.7s" } as React.CSSProperties}
          >
            {dados.caminhos ? (
              <ul
                className={`grid w-full gap-3 ${dados.caminhos.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}
              >
                {dados.caminhos.map((caminho) => (
                  <li key={caminho.rotulo} className="flex">
                    <a
                      href={linkDoCta(caminho.cta)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative isolate flex w-full items-center justify-between gap-4 overflow-hidden bg-accent px-6 py-4 text-on-accent transition-colors duration-500 ease-dvsy"
                    >
                      <span
                        aria-hidden
                        className="absolute inset-0 -z-10 translate-y-full bg-accent-hover transition-transform duration-500 ease-dvsy group-hover:translate-y-0"
                      />
                      <span className="flex flex-col gap-1">
                        <span
                          className={`mf-tecnico text-[0.9rem] ${dados.caminhos?.length === 3 ? "leading-snug text-balance" : "whitespace-nowrap"}`}
                        >
                          {caminho.rotulo}
                        </span>
                        {caminho.apoio ? (
                          <span className="text-sm leading-snug opacity-80">{caminho.apoio}</span>
                        ) : null}
                      </span>
                      <WhatsApp className="size-5 shrink-0 transition-transform duration-500 ease-dvsy group-hover:translate-x-1" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <Botao href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</Botao>
            )}
            {secundario && !dados.caminhos ? (
              <a
                href={secundario.href}
                className="link-regua mf-tecnico inline-flex min-h-11 items-center text-hi"
                style={{ "--regua-offset": "0.6rem" } as React.CSSProperties}
              >
                {secundario.rotulo}
              </a>
            ) : null}
          </div>
          <div
            className={`mf-surge hidden items-center gap-5 ${dados.caminhos ? "" : "lg:flex"}`}
            style={{ "--atraso": "0.85s" } as React.CSSProperties}
          >
            <p className="mf-tecnico text-right text-low">
              {escritorio.advogado.nome}
              <br />
              {OAB}
            </p>
            <span aria-hidden className="relative block h-14 w-px overflow-hidden bg-line">
              <span className="mf-descer absolute inset-x-0 top-0 h-1/3 bg-hi" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
