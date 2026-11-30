import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { WhatsApp } from "@/ui/Icones";
import { Botao } from "../ui/Botao";
import { ComEnfase } from "../ui/Enfase";
import { Escala } from "../ui/Escala";
import { Ficha, type LinhaFicha } from "../ui/Ficha";
import { Rotulo } from "../ui/Rotulo";

type Props = { id: string; dados: DadosDe<"hero"> };

/** Metadados técnicos do escritório; os `fatos` do conteúdo vencem. */
function metadados(dados: DadosDe<"hero">): LinhaFicha[] {
  if (dados.fatos?.length)
    return dados.fatos.map((f, i) => ({ chave: f.rotulo ?? `Dado ${i + 1}`, valor: f.valor }));
  const { escritorio, contato } = conteudo;
  const linhas: LinhaFicha[] = [{ chave: "Inscrição", valor: OAB }];
  if (contato.endereco)
    linhas.push({ chave: "Sede", valor: `${contato.endereco.cidade}/${contato.endereco.uf}` });
  else if (contato.atendimentoOnline) linhas.push({ chave: "Atendimento", valor: "Online" });
  if (escritorio.advogado.tempoExperiencia)
    linhas.push({ chave: "Experiência", valor: escritorio.advogado.tempoExperiencia });
  linhas.push({ chave: "Áreas", valor: escritorio.areas.slice(0, 2).join(" · ") });
  return linhas.slice(0, 4);
}

/**
 * Split assimétrico: texto em cinco colunas sobre o papel, foto em sete
 * sangrando até a borda direita, abrindo por clip-path no carregamento e
 * correndo em parallax leve (CSS ligado à rolagem, sem JavaScript). Título moderado (a foto é a protagonista) e
 * os metadados do escritório numa ficha em mono no pé da coluna. Com
 * `fotoInteira`, a foto cobre o hero e o texto vira uma prancha opaca no
 * canto inferior esquerdo (contraste independente da foto).
 *
 * Server component: h1 e foto saem no HTML e são o LCP; a entrada é CSS
 * puro e a foto nasce 82% aberta, então nada espera hidratação.
 */
export function Hero({ id, dados }: Props) {
  const linhas = [dados.tituloLinhaUm, dados.tituloLinhaDois, dados.tituloLinhaTres].filter(
    (l): l is string => Boolean(l),
  );
  const imagem = conteudo.imagens.hero;
  const inteira = dados.fotoInteira === true;
  const { endereco } = conteudo.contato;

  const foto = (
    <div className="tr-hero-foto absolute inset-0 overflow-hidden bg-carbon">
      <div className="tr-parallax-hero absolute inset-0">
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
      </div>
      <span aria-hidden className="tr-hero-cortina absolute inset-x-0 bottom-0 h-[18%] bg-canvas" />
    </div>
  );

  const legenda = (
    <div className="tr-mono absolute bottom-0 left-0 z-10 flex items-center gap-4 bg-canvas px-4 py-3 text-low">
      <span>Fig. 01</span>
      <Escala className="text-hi" />
      {endereco ? (
        <span className="hidden sm:inline">
          {endereco.cidade}/{endereco.uf}
        </span>
      ) : null}
    </div>
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative flex min-h-[100svh] flex-col pt-16 lg:grid lg:grid-cols-12 lg:pt-[4.5rem]"
    >
      {/* foto: no celular uma faixa no topo; no desktop sete colunas sangrando
          à direita (ou o hero inteiro com fotoInteira) */}
      <div
        className={`relative aspect-[16/11] w-full sm:aspect-[16/9] lg:aspect-auto ${
          inteira
            ? "lg:absolute lg:inset-0 lg:top-[4.5rem]"
            : "lg:order-2 lg:col-span-7 lg:col-start-6 lg:min-h-[calc(100svh-4.5rem)]"
        }`}
      >
        {foto}
        {legenda}
      </div>

      <div
        className={`gutter relative z-10 flex flex-col justify-between gap-10 pt-7 pb-10 lg:order-1 lg:pt-12 lg:pb-12 ${
          inteira
            ? "lg:col-span-6 lg:mt-auto lg:mb-14 lg:ml-[clamp(1.125rem,0.5rem+2.6vw,3.5rem)] lg:bg-canvas lg:px-10 lg:pt-10 xl:col-span-5"
            : "lg:col-span-5 lg:pr-10 xl:pr-14"
        }`}
      >
        <div>
          <Rotulo texto={dados.eyebrow ?? conteudo.escritorio.nomeCurto} className="tr-entra" />
          <h1
            id={`${id}-titulo`}
            className="mt-6 text-display tracking-[-0.035em] text-hi lg:mt-10"
          >
            {linhas.map((linha, i) => (
              <span
                key={linha}
                className="tr-entra block"
                style={{ "--i": i + 1 } as React.CSSProperties}
              >
                <ComEnfase texto={linha} enfase={dados.enfase} />
              </span>
            ))}
          </h1>
          <p
            className="tr-entra mt-6 max-w-[44ch] text-lead text-mid"
            style={{ "--i": linhas.length + 1 } as React.CSSProperties}
          >
            {dados.subtitulo}
          </p>
          <div
            className="tr-entra mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ "--i": linhas.length + 2 } as React.CSSProperties}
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

        <div className="tr-entra" style={{ "--i": linhas.length + 3 } as React.CSSProperties}>
          <span aria-hidden className="tr-regua-entra mb-0 block h-px bg-hi" />
          <Ficha linhas={metadados(dados)} className="[&>div:first-child]:border-t-0" />
        </div>
      </div>
    </section>
  );
}
