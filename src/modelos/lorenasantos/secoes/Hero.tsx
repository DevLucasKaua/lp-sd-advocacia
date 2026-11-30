import { conteudo, linkDoCta, NAV, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Parallax } from "@/ui/Parallax";
import { Botao } from "../ui/Botao";
import { Duotone } from "../ui/Duotone";
import { estiloLinhaGrande, Ornamento } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"hero"> };

/**
 * Hero dividido: coluna de texto à esquerda e a foto ocupando a metade
 * direita de ponta a ponta no desktop (bloco abaixo do texto no celular).
 * O título tem duas camadas: a primeira linha em itálico leve e a segunda em
 * caixa alta pesada, que avança sobre a foto e vira só contorno ali (máscaras
 * em estilos.css). O contorno é tinta com um halo da cor do fundo por baixo,
 * para ler sobre foto clara ou escura. Server component: o h1 e a foto são
 * o LCP.
 */
export function Hero({ id, dados }: Props) {
  const { advogado } = conteudo.escritorio;
  const linhaGrande = dados.tituloLinhaDois ?? dados.tituloLinhaUm;
  const linhaApoio = dados.tituloLinhaDois ? dados.tituloLinhaUm : null;
  const proxima = NAV.find((item) => item.href !== `#${id}`);

  const camadas = (
    <>
      {linhaApoio ? <span className="ls-linha-apoio">{linhaApoio}</span> : null}
      <span className="ls-linha-grande" style={estiloLinhaGrande(linhaGrande)}>
        {linhaGrande}
      </span>
    </>
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative overflow-hidden bg-canvas"
    >
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col px-6 pt-28 pb-10 md:px-10 md:pt-36 md:pb-16 lg:min-h-[100svh] lg:flex-row lg:items-center lg:py-28">
        <div className="flex flex-col lg:w-1/2 lg:pr-8">
          <h1 id={`${id}-titulo`} className="ls-hero-titulo relative text-hi">
            <span aria-hidden className="ls-hero-contorno absolute top-0 left-0 hidden lg:block">
              {camadas}
            </span>
            <span
              aria-hidden
              className="ls-hero-contorno-tinta absolute top-0 left-0 hidden lg:block"
            >
              {camadas}
            </span>
            <span className="ls-hero-solido block">{camadas}</span>
          </h1>

          <Ornamento className="mt-6 mb-3" />
          <p className="ls-caps text-[clamp(0.875rem,0.8rem_+_0.5vw,1.125rem)] text-hi">
            {advogado.tratamento} · {OAB}
            {advogado.tempoExperiencia ? ` · ${advogado.tempoExperiencia}` : ""}
          </p>

          <p className="mt-6 max-w-lg text-lead text-mid">{dados.subtitulo}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Botao href={linkDoCta(dados.cta)} externo variante="secundario">
              {dados.cta.rotulo}
            </Botao>
            {proxima ? (
              <Botao href={proxima.href} variante="fantasma">
                Ver {proxima.rotulo.toLowerCase()}
              </Botao>
            ) : null}
          </div>
        </div>
      </div>

      {/* Foto: bloco abaixo do texto no celular; metade direita, do topo à
          base, no desktop. O parallax tem folga vertical para não expor as
          bordas da imagem. A fusão com o lado sólido é máscara (.ls-hero-foto),
          não véu por cima: a foto some em curva suave para o próprio fundo da
          seção, sem faixa nem costura, e fica transparente sob o cabeçalho. */}
      <div className="ls-hero-foto relative mt-2 h-[360px] overflow-hidden sm:h-[480px] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-auto lg:w-1/2">
        <Parallax amplitude={4} ancora="topo" className="absolute inset-0">
          <Duotone
            imagem={conteudo.imagens.hero}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-full w-full"
            veu="gradiente"
            opacidade={0.45}
            prioritario
          />
        </Parallax>
        {/* Vinheta escura na base: assenta a foto antes da faixa seguinte. */}
        <div aria-hidden className="ls-vinheta absolute inset-x-0 bottom-0 h-44" />
      </div>
    </section>
  );
}
