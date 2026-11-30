import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "@/ui/Botao";
import { FundoImagem } from "@/ui/FundoImagem";
import { WhatsApp } from "@/ui/Icones";
import { Parallax } from "@/ui/Parallax";

type Props = { id: string; dados: DadosDe<"hero"> };

/**
 * Server component de propósito. O h1 e a foto são o LCP e não podem depender
 * da hidratação, então nada aqui nasce com opacidade zero.
 */
export function Hero({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-28 pb-16 sm:pb-20 lg:pb-24"
    >
      <Parallax amplitude={9} ancora="topo" className="absolute inset-0">
        <FundoImagem imagem={conteudo.imagens.hero} prioritario camada="nenhum" />
      </Parallax>
      <div aria-hidden className="veu-hero absolute inset-0" />

      <div className="gutter relative mx-auto w-full max-w-[1440px]">
        <h1 id={`${id}-titulo`} className="display max-w-[16ch] text-hi lg:max-w-[22ch]">
          <span className="block">{dados.tituloLinhaUm}</span>
          {dados.tituloLinhaDois ? <span className="block">{dados.tituloLinhaDois}</span> : null}
        </h1>

        <div className="mt-9 flex flex-col gap-8 sm:mt-12 md:flex-row md:items-end md:justify-between md:gap-12">
          <p className="max-w-[52ch] text-lead text-hi/85">{dados.subtitulo}</p>
          <Botao
            href={linkDoCta(dados.cta)}
            externo
            icone={<WhatsApp className="size-4" />}
            className="shrink-0"
          >
            {dados.cta.rotulo}
          </Botao>
        </div>
      </div>
    </section>
  );
}
