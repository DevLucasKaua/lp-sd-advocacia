import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { WhatsApp } from "@/ui/Icones";
import { Botao } from "../ui/Botao";
import { CotaTitulo } from "../ui/CotaTitulo";
import { ComEnfase } from "../ui/Enfase";
import { Escala } from "../ui/Escala";
import { sementeDe } from "../ui/indice";
import { Marco } from "../ui/Marco";
import { PreloadFontes } from "../ui/PreloadFontes";
import { Relevo } from "../ui/Relevo";
import { Rotulo } from "../ui/Rotulo";

type Props = { id: string; dados: DadosDe<"hero"> };

type Coordenada = { chave: string; valor: string };

/** As "coordenadas" do escritório no marco; os `fatos` do conteúdo vencem. */
function coordenadas(dados: DadosDe<"hero">): Coordenada[] {
  if (dados.fatos?.length)
    return dados.fatos.map((f, i) => ({ chave: f.rotulo ?? `Dado ${i + 1}`, valor: f.valor }));
  const { escritorio, contato } = conteudo;
  const linhas: Coordenada[] = [{ chave: "Inscrição", valor: OAB }];
  if (contato.endereco)
    linhas.push({ chave: "Sede", valor: `${contato.endereco.cidade}/${contato.endereco.uf}` });
  else if (contato.atendimentoOnline) linhas.push({ chave: "Atendimento", valor: "Online" });
  if (escritorio.advogado.tempoExperiencia)
    linhas.push({ chave: "Experiência", valor: escritorio.advogado.tempoExperiencia });
  else linhas.push({ chave: "Áreas", valor: escritorio.areas.slice(0, 2).join(", ") });
  return linhas.slice(0, 3);
}

/**
 * A folha da carta: um campo na mata com margem de papel (a barra do topo é
 * a margem de cima), fio de enquadramento com marcas de graduação e as
 * curvas de nível do escritório geradas no build, a 13% de opacidade, com
 * uma cota em sépia que corre atrás do título e se desenha na chegada. O
 * texto fica à esquerda, sobre o fundo controlado: o contraste não depende
 * da foto. À direita, a foto do acervo (imagens.hero) recortada numa lupa
 * e o marco geodésico com a inscrição e a sede como coordenadas.
 *
 * Server component: h1 e foto saem no HTML; a entrada é CSS puro e não
 * toca no título nem no subtítulo (o LCP).
 */
export function Hero({ id, dados }: Props) {
  const linhas = [dados.tituloLinhaUm, dados.tituloLinhaDois, dados.tituloLinhaTres].filter(
    (l): l is string => Boolean(l),
  );
  const imagem = conteudo.imagens.hero;
  const { endereco } = conteudo.contato;
  const coords = coordenadas(dados);
  const legenda = endereco ? `${endereco.cidade}/${endereco.uf}` : conteudo.escritorio.nomeCurto;

  const lupa = (tamanho: string, extra = "") => (
    <div className={`relative shrink-0 ${tamanho} ${extra}`}>
      {/* graduação da lente */}
      <span
        aria-hidden
        className="absolute -inset-2.5 rounded-full border border-dashed border-line-2 md:-inset-4"
      />
      <div className="cn-lupa relative h-full w-full overflow-hidden rounded-full border border-line-2 bg-carbon">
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
          className="h-full w-full object-cover"
        />
        {/* véu da mata na borda da lente: a foto assenta no mapa */}
        <span
          aria-hidden
          className="absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.25),inset_0_0_2.5rem_rgb(0_0_0/0.35)]"
        />
      </div>
      {/* retícula */}
      <span
        aria-hidden
        className="absolute top-1/2 -right-6 -left-6 h-px bg-line-2 md:-right-10 md:-left-10"
      />
      <span
        aria-hidden
        className="absolute -top-6 -bottom-6 left-1/2 w-px bg-line-2 md:-top-10 md:-bottom-10"
      />
    </div>
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative bg-canvas pt-16 md:px-[clamp(0.75rem,0.25rem+1.2vw,1.5rem)] md:pb-[clamp(0.75rem,0.25rem+1.2vw,1.5rem)] lg:pt-[4.5rem]"
    >
      <PreloadFontes />
      <div
        data-inverso
        className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden md:min-h-[calc(100svh-4rem-clamp(0.75rem,0.25rem+1.2vw,1.5rem))] md:rounded-[2px] lg:min-h-[calc(100svh-4.5rem-clamp(0.75rem,0.25rem+1.2vw,1.5rem))]"
      >
        {/* relevo: um desenho na proporção do celular e outro na do desktop,
            para o "slice" não ampliar as curvas no retrato */}
        <Relevo
          semente={sementeDe("hero-retrato")}
          proporcao={0.55}
          linhas={8}
          malha={36}
          respira
          semDestaque
          className="absolute inset-0 h-full w-full md:hidden"
        />
        <Relevo
          semente={sementeDe("hero")}
          proporcao={1.75}
          linhas={10}
          respira
          semDestaque
          className="absolute inset-0 hidden h-full w-full md:block"
        />

        {/* fio de enquadramento com graduação, como a moldura da carta */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-2.5 border border-line md:inset-4"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-2.5 top-2.5 h-1.5 bg-[repeating-linear-gradient(to_right,var(--color-line-2)_0_1px,transparent_1px_4.5rem)] md:inset-x-4 md:top-4"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-2.5 left-2.5 w-1.5 bg-[repeating-linear-gradient(to_bottom,var(--color-line-2)_0_1px,transparent_1px_4.5rem)] md:inset-y-4 md:left-4"
        />

        <div className="gutter relative mx-auto grid w-full max-w-[1440px] flex-1 content-center gap-10 py-14 md:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-7 xl:col-span-7">
            <Rotulo texto={dados.eyebrow ?? conteudo.escritorio.nomeCurto} className="cn-entra" />
            {/* o tamanho do título cabe a linha mais longa numa linha só da
                coluna (cqi): no celular, três linhas do conteúdo são três
                linhas na tela, nunca quatro */}
            <div className="relative mt-6 [container-type:inline-size] lg:mt-8">
              <CotaTitulo semente={sementeDe("cota-titulo")} />
              <h1
                id={`${id}-titulo`}
                className="relative text-hi [text-wrap:balance] [font-size:min(var(--text-display),calc(100cqi/(var(--cn-letras)*0.5)))] leading-[1.02]"
                style={
                  {
                    "--cn-letras": Math.max(...linhas.map((l) => l.length), 12),
                  } as React.CSSProperties
                }
              >
                {/* título e subtítulo nascem prontos: são o LCP (texto com
                  opacidade animada não conta, e o LCP caía na logo tarde) */}
                {linhas.map((linha) => (
                  <span key={linha} className="block">
                    <ComEnfase texto={linha} enfase={dados.enfase} />
                  </span>
                ))}
              </h1>
            </div>
            <p className="mt-6 max-w-[46ch] text-lead text-mid lg:mt-8">{dados.subtitulo}</p>
            <div
              className="cn-entra mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-10"
              style={{ "--i": 1 } as React.CSSProperties}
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

          {/* lupa e marco: no desktop, a coluna da direita; no celular, uma
              linha com o marco à esquerda e a lupa pequena à direita */}
          <div
            className="cn-entra flex items-end justify-between gap-6 lg:col-span-5 lg:flex-col lg:items-center lg:justify-center lg:gap-14"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            {lupa(
              "size-28 sm:size-32 lg:size-[clamp(15rem,9rem+11vw,23rem)]",
              "order-2 mr-3 mb-2 lg:order-1 lg:mr-0 lg:mb-0 lg:ml-12",
            )}
            <div className="order-1 flex min-w-0 items-start gap-3 lg:order-2 lg:self-start lg:pl-6">
              <Marco cheio className="cn-apoio mt-0.5 size-4" />
              <dl className="grid gap-x-5 gap-y-1.5 sm:grid-cols-[auto_1fr]">
                {coords.map((c) => (
                  <div key={c.chave} className="contents">
                    <dt className="cn-mono text-low">{c.chave}</dt>
                    <dd className="cn-mono mb-1.5 text-hi sm:mb-0 [overflow-wrap:anywhere]">
                      {c.valor}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* pé da folha: escala gráfica e a legenda da sede */}
        <div
          aria-hidden
          className="gutter relative mx-auto flex w-full max-w-[1440px] items-center gap-5 pb-7 md:pb-9"
        >
          <span className="w-24 text-low" data-abre data-visto>
            <Escala trechos={4} />
          </span>
          <span className="cn-mono text-low">{legenda}</span>
        </div>
      </div>
    </section>
  );
}
