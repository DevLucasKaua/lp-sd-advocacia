import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { WhatsApp } from "@/ui/Icones";
import { Parallax } from "@/ui/Parallax";
import { Botao } from "../ui/Botao";
import { CarrosselHero } from "../ui/CarrosselHero";

type Props = { id: string; dados: DadosDe<"hero"> };

/**
 * Cartão de vidro escuro sobre foto com parallax e crossfade. Começa abaixo do
 * cabeçalho (que é opaco) e cabe na altura restante da tela. O h1 é o LCP e
 * não nasce com opacidade zero: nada aqui depende da hidratação.
 */
export function Hero({ id, dados }: Props) {
  const { imagens } = conteudo;
  // O crossfade usa as fotos de apoio em paisagem; retrato ficaria cortado.
  const slides = [imagens.hero, ...imagens.apoio.filter((i) => i.maior > i.altura)].slice(0, 3);
  const metodo = conteudo.secoes.find((s) => s.tipo === "metodo");

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-tom="tinta"
      className="relative mt-16 overflow-hidden md:mt-20"
    >
      <Parallax amplitude={9} ancora="topo" className="absolute inset-0">
        <CarrosselHero imagens={slides} />
      </Parallax>
      <div aria-hidden className="fj-veu-hero absolute inset-0" />

      <div className="relative flex min-h-[calc(100svh-4rem)] items-center md:min-h-[calc(100svh-5rem)]">
        <div className="gutter mx-auto w-full max-w-6xl py-10 md:py-16">
          <article className="fj-vidro max-w-xl overflow-hidden rounded-[4px] px-7 py-9 md:max-w-2xl md:px-12 md:py-14">
            <span aria-hidden className="fj-fio absolute top-0 left-0 h-px w-1/2" />
            <span aria-hidden className="fj-fio absolute bottom-0 left-0 h-px w-1/2" />

            <h1
              id={`${id}-titulo`}
              className="font-display text-display font-semibold text-(--color-tinta-hi)"
            >
              <span className="block">{dados.tituloLinhaUm}</span>
              {dados.tituloLinhaDois ? (
                <span className="block">{dados.tituloLinhaDois}</span>
              ) : null}
            </h1>

            <p className="mt-5 max-w-[46ch] text-body leading-[1.55] text-(--color-tinta-hi)/85 md:mt-6">
              {dados.subtitulo}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Botao href={linkDoCta(dados.cta)} externo icone={<WhatsApp className="size-4" />}>
                {dados.cta.rotulo}
              </Botao>
              {metodo ? (
                <Botao href={`#${metodo.id}`} variante="secundario" tom="tinta">
                  Como funciona
                </Botao>
              ) : null}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
