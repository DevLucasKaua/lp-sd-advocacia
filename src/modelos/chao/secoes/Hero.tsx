import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { WhatsApp } from "@/ui/Icones";
import { Botao } from "../ui/Botao";
import { ComEnfase } from "../ui/Enfase";
import { EstiloLotes } from "../ui/EstiloLotes";
import { Lote } from "../ui/Lote";
import { Rotulo } from "../ui/Rotulo";
import { estrada } from "../ui/estilos";

type Props = { id: string; dados: DadosDe<"hero"> };

type Fato = { chave: string; valor: string };

/** Os dados do escritório no lote menor; os `fatos` do conteúdo vencem. */
function fatosDoLote(dados: DadosDe<"hero">): Fato[] {
  if (dados.fatos?.length)
    return dados.fatos.map((f, i) => ({ chave: f.rotulo ?? `Dado ${i + 1}`, valor: f.valor }));
  const { escritorio } = conteudo;
  const fatos: Fato[] = [{ chave: "Inscrição", valor: OAB }];
  if (escritorio.advogado.tempoExperiencia)
    fatos.push({ chave: "Experiência", valor: escritorio.advogado.tempoExperiencia });
  fatos.push({ chave: "Atuação", valor: escritorio.areas[0] });
  return fatos.slice(0, 3);
}

/** A frase da faixa de palha: onde o escritório atende. */
function atendimento(): string {
  const { endereco, atendimentoOnline } = conteudo.contato;
  if (endereco)
    return `Atendimento em ${endereco.cidade}/${endereco.uf}${
      atendimentoOnline ? " e online em todo o Brasil" : ""
    }`;
  return "Atendimento online em todo o Brasil";
}

/**
 * Hero em lotes: um bloco grande de terra (a faixa escura da marca) com o
 * título claro, a foto do acervo num lote ao lado (5/12 no desktop, faixa
 * abaixo no celular) e um lote menor de cerrado com os dados do escritório.
 * As junções são retas, com a estrada da página entre os blocos: sem véu,
 * sem degradê, e o contraste do texto nunca depende da foto. Uma faixa de
 * palha fecha o hero com o atendimento.
 *
 * Server component: h1 e foto saem no HTML; a entrada é CSS (os lotes
 * encaixam, só transform na foto).
 */
export function Hero({ id, dados }: Props) {
  const linhas = [dados.tituloLinhaUm, dados.tituloLinhaDois, dados.tituloLinhaTres].filter(
    (l): l is string => Boolean(l),
  );
  const imagem = conteudo.imagens.hero;
  const fatos = fatosDoLote(dados);
  const n = linhas.length;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="flex flex-col bg-canvas pt-16 lg:min-h-[100svh] lg:pt-[4.5rem]"
    >
      <EstiloLotes />
      <div className={`grid flex-1 lg:grid-cols-12 ${estrada}`}>
        <Lote
          cor="terra"
          sulco={90}
          className="gutter flex flex-col justify-center pt-10 pb-12 lg:col-span-7 lg:py-16 lg:pr-14"
        >
          <div className="max-w-[44rem]">
            {dados.eyebrow ? (
              <div className="ch-entra mb-6 lg:mb-8">
                <Rotulo texto={dados.eyebrow} className="text-mid" />
              </div>
            ) : null}
            <h1 id={`${id}-titulo`} className="text-display text-hi">
              {linhas.map((linha, i) => (
                <span
                  key={linha}
                  className="ch-entra block"
                  style={{ "--i": i + 1 } as React.CSSProperties}
                >
                  <ComEnfase texto={linha} enfase={dados.enfase} />
                </span>
              ))}
            </h1>
            <p
              className="ch-entra mt-6 max-w-[42ch] text-lead text-mid lg:mt-8"
              style={{ "--i": n + 1 } as React.CSSProperties}
            >
              {dados.subtitulo}
            </p>
            <div
              className="ch-entra mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-10"
              style={{ "--i": n + 2 } as React.CSSProperties}
            >
              <Botao href={linkDoCta(dados.cta)} icone={<WhatsApp className="size-4" />}>
                {dados.cta.rotulo}
              </Botao>
              {dados.ctaSecundario ? (
                <Botao href={`#${dados.ctaSecundario.secao}`} variante="contorno" externo={false}>
                  {dados.ctaSecundario.rotulo}
                </Botao>
              ) : null}
            </div>
          </div>
        </Lote>

        <div className={`grid lg:col-span-5 lg:grid-rows-[1fr_auto] ${estrada}`}>
          <div className="ch-hero-foto relative aspect-[16/10] overflow-hidden bg-carbon sm:aspect-[16/8] lg:aspect-auto lg:min-h-[18rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={srcDe(imagem)}
              srcSet={srcSetDe(imagem)}
              sizes="100vw"
              alt={imagem.alt}
              width={imagem.maior}
              height={imagem.altura}
              decoding="async"
              loading="eager"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <Lote cor="cerrado" className="ch-hero-foto px-6 py-6 lg:px-8 lg:py-7">
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {fatos.map((f) => (
                <div key={f.chave}>
                  <dt className="ch-rotulo text-low">{f.chave}</dt>
                  <dd className="mt-1 text-[1.0625rem] leading-snug font-medium text-hi [overflow-wrap:anywhere]">
                    {f.valor}
                  </dd>
                </div>
              ))}
            </dl>
          </Lote>
        </div>
      </div>

      <Lote cor="palha" className="ch-hero-faixa mt-[var(--ch-estrada)]">
        <div className="gutter flex min-h-14 items-center py-3">
          <p className="text-[1.0625rem] font-semibold text-hi">{atendimento()}</p>
        </div>
      </Lote>
    </section>
  );
}
