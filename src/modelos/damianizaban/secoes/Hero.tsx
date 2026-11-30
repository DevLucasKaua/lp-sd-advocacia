import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { FundoImagem } from "@/ui/FundoImagem";
import { Parallax } from "@/ui/Parallax";
import { Botao } from "../ui/Botao";
import { Ornamento } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"hero"> };

/**
 * Hero full-bleed: a foto de `imagens.hero` (cena do tema, nunca o retrato)
 * ocupa a seção inteira em cor, um pouco baixada, sob o véu na tinta da marca
 * (`.dz-veu-hero`), alcança o topo atrás do cabeçalho transparente e deriva
 * no scroll. O véu é o que segura o AA do texto sobre qualquer foto; a foto
 * em si tem de aparecer: o duotone antigo a apagava e as LPs o tiravam à mão.
 * Subtítulo em text-hi cheio (sem /85): a conta do véu é com o texto opaco.
 * Conteúdo centralizado: filete com losango, h1 em Bodoni, subtítulo e o
 * único botão cheio acima da dobra. Server component: o h1 e a foto são
 * o LCP e nada aqui nasce com opacidade zero.
 */
export function Hero({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-escuro=""
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-carbon"
    >
      <Parallax amplitude={9} ancora="topo" className="absolute inset-0">
        <FundoImagem
          imagem={conteudo.imagens.hero}
          prioritario
          camada="nenhum"
          className="brightness-[0.85] saturate-[0.85]"
        />
      </Parallax>
      <div aria-hidden className="dz-veu-hero absolute inset-0" />

      <div className="gutter relative z-10 mx-auto flex w-full max-w-6xl grow flex-col items-center justify-center pt-32 pb-20 text-center md:pt-36">
        <Ornamento />

        <h1
          id={`${id}-titulo`}
          className="mt-7 max-w-4xl font-display text-display font-normal text-hi [overflow-wrap:anywhere]"
        >
          <span className="block">{dados.tituloLinhaUm}</span>
          {dados.tituloLinhaDois ? <span className="block">{dados.tituloLinhaDois}</span> : null}
        </h1>

        <p className="mt-6 max-w-[52ch] text-lead text-hi">{dados.subtitulo}</p>

        <Botao href={linkDoCta(dados.cta)} externo className="mt-9">
          {dados.cta.rotulo}
        </Botao>
      </div>
    </section>
  );
}
