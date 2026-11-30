import { conteudo, ID_HERO, linkDoCta, NAV, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { Botao } from "../ui/Botao";
import { palavrasDe } from "../ui/palavras";

type Props = { id: string; dados: DadosDe<"hero"> };

/** Largura média de uma letra da Cormorant Garamond em caixa normal (0,38em a 0,46em), com folga. Se ainda assim não couber, a linha quebra dentro da própria máscara. */
const LETRA = 0.45;

/** A linha mais longa ocupa a largura útil, sem passar de 14svh por linha nem de 10rem. */
function tamanhoDoTitulo(linhas: string[]) {
  const maior = Math.max(...linhas.map((l) => l.length), 8);
  const porLinha = linhas.length >= 3 ? 14 : 17;
  return `min(calc((100vw - 2 * clamp(1.125rem, 0.5rem + 2.6vw, 3.5rem)) / ${(maior * LETRA).toFixed(2)}), ${porLinha}svh, 10rem)`;
}

/**
 * Hero "os detalhes": a foto do hero desfocada e, por cima, a mesma foto
 * nítida recortada numa janela com cantos de mira, que abre de um fio no
 * primeiro quadro (clip-path em CSS: o LCP não espera hidratação). A frase
 * em serifa sobe linha a linha; a do meio sai em contorno, cruzando a foto.
 * Subtítulo e botões num cartão de vidro fosco.
 */
export function Hero({ id, dados }: Props) {
  const { hero } = conteudo.imagens;
  const { escritorio, contato } = conteudo;
  const praca = contato.endereco ? `${contato.endereco.cidade}/${contato.endereco.uf}` : null;
  const linhas = [dados.tituloLinhaUm, dados.tituloLinhaDois, dados.tituloLinhaTres].filter(
    (l): l is string => Boolean(l),
  );
  const marcadas = palavrasDe(linhas.join(" "), dados.enfase);
  let cursor = 0;
  const porLinha = linhas.map((linha) => {
    const n = linha.split(" ").length;
    const trecho = marcadas.slice(cursor, cursor + n);
    cursor += n;
    return trecho;
  });
  // a linha do meio (de três) vai em contorno, se não for a da ênfase
  const contorno = linhas.length >= 3 ? 1 : -1;

  const secundario = dados.ctaSecundario
    ? { rotulo: dados.ctaSecundario.rotulo, href: `#${dados.ctaSecundario.secao}` }
    : (() => {
        const proxima = NAV.find((item) => item.href !== `#${ID_HERO}`);
        return proxima ? { rotulo: proxima.rotulo, href: proxima.href } : null;
      })();

  const foto = (classe: string, prioridade: boolean) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={srcDe(hero)}
      srcSet={srcSetDe(hero)}
      sizes="(min-width: 1024px) 48vw, 100vw"
      alt={prioridade ? hero.alt : ""}
      aria-hidden={prioridade ? undefined : true}
      width={hero.maior}
      height={hero.altura}
      decoding="async"
      fetchPriority={prioridade ? "high" : undefined}
      loading="eager"
      className={`absolute inset-0 h-full w-full object-cover object-[50%_18%] ${classe}`}
    />
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="mf-grao relative isolate flex min-h-svh flex-col overflow-hidden bg-canvas"
    >
      {/* foto: alto da tela no celular, coluna da direita no desktop */}
      <div className="sms-caixa-janela absolute inset-x-0 top-[4.5rem] -z-10 h-[calc(64svh-4.5rem)] lg:top-24 lg:right-0 lg:bottom-0 lg:left-auto lg:h-auto lg:w-[min(48vw,820px)]">
        <div aria-hidden className="mf-luz absolute inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="mf-assenta absolute inset-0">
            {foto("sms-desfoque", false)}
            {foto("sms-janela", true)}
          </div>
          <div aria-hidden className="mf-veu-hero absolute inset-0" />
        </div>
        {/* moldura da janela, com cantos de mira e a legenda */}
        <div aria-hidden className="sms-moldura absolute border border-accent/45">
          <span className="sms-canto -top-px -left-px border-t-2 border-l-2" />
          <span className="sms-canto -top-px -right-px border-t-2 border-r-2" />
          <span className="sms-canto -bottom-px -left-px border-b-2 border-l-2" />
          <span className="sms-canto -right-px -bottom-px border-r-2 border-b-2" />
          <span className="mf-tecnico absolute top-full right-0 mt-3 hidden text-[0.65rem] text-mid sm:block">
            Cada detalhe do caso importa
          </span>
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
              className="-mt-[0.2em] -mb-[0.12em] block overflow-hidden px-[0.04em] pt-[0.2em] pb-[0.14em] text-balance"
            >
              <span
                className={`mf-linha block ${i === contorno && !palavras.some((p) => p.enfase) ? "sms-contorno-forte" : ""}`}
                style={{ "--i": i } as React.CSSProperties}
              >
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

        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-[minmax(0,40rem)_1fr] lg:items-end">
          <div
            className="sms-vidro mf-surge p-6 sm:p-8"
            style={{ "--atraso": "0.6s" } as React.CSSProperties}
          >
            <p className="max-w-[34rem] text-lead text-hi/90">{dados.subtitulo}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Botao href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</Botao>
              {secundario ? (
                <a
                  href={secundario.href}
                  className="link-regua mf-tecnico inline-flex min-h-11 items-center text-hi"
                  style={{ "--regua-offset": "0.6rem" } as React.CSSProperties}
                >
                  {secundario.rotulo}
                </a>
              ) : null}
            </div>
          </div>
          <div
            className="mf-surge hidden items-center justify-end gap-5 lg:flex"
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
