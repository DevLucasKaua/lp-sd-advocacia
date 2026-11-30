import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { FundoImagem } from "@/ui/FundoImagem";
import { WhatsApp } from "@/ui/Icones";
import { Parallax } from "@/ui/Parallax";
import { Botao } from "../ui/Botao";

type Props = { id: string; dados: DadosDe<"hero"> };

/**
 * Hero escuro e centrado: foto full-bleed sob rampa de tinta, título em serifa
 * caixa baixa, subtítulo e botão claro, entrando em sequência por animação
 * de CSS. Server component: o h1 e a foto são o LCP.
 */
export function Hero({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="lf-banda relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-hi pt-16 pb-12 lg:pt-20"
    >
      <Parallax amplitude={8} ancora="topo" className="absolute inset-0">
        <FundoImagem
          imagem={conteudo.imagens.hero}
          prioritario
          camada="nenhum"
          posicao="object-[center_60%]"
        />
      </Parallax>
      <div aria-hidden className="lf-veu absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 text-center">
        <h1
          id={`${id}-titulo`}
          className="lf-entrada text-display tracking-[-0.01em] text-balance text-invert"
        >
          <span className="block">{dados.tituloLinhaUm}</span>
          {dados.tituloLinhaDois ? <span className="block">{dados.tituloLinhaDois}</span> : null}
        </h1>

        <p className="lf-entrada lf-entrada-2 mx-auto mt-5 max-w-xl text-lead text-invert/80 md:mt-6">
          {dados.subtitulo}
        </p>

        <div className="lf-entrada lf-entrada-3 mt-8 md:mt-10">
          <Botao
            href={linkDoCta(dados.cta)}
            variante="claro"
            icone={<WhatsApp className="size-4" />}
          >
            {dados.cta.rotulo}
          </Botao>
        </div>
      </div>
    </section>
  );
}
