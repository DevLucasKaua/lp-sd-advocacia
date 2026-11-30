import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Moldura } from "../ui/Moldura";

type Props = { id: string; dados: DadosDe<"destaque"> };

/**
 * Banda de tinta com a foto sangrando até a borda esquerda da tela e, à
 * direita, uma frase grande em serifa clara com botão claro (o "DarkCta" da
 * origem). Com poucas fotos de apoio, a do hero volta aqui.
 */
export function Destaque({ id, dados }: Props) {
  const foto = conteudo.imagens.apoio[2] ?? conteudo.imagens.hero;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="lf-banda bg-hi">
      <div className="flex flex-col lg:grid lg:grid-cols-[5fr_7fr] lg:items-stretch">
        <Moldura
          imagem={foto}
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="aspect-[4/5] w-full sm:aspect-[4/3] lg:aspect-auto lg:min-h-[640px]"
          amplitude={4}
        />
        <Reveal className="flex items-center">
          <div className="gutter py-14 md:py-16 lg:max-w-2xl lg:px-16 lg:py-24">
            <h2
              id={`${id}-titulo`}
              className="text-h2 tracking-[-0.005em] text-balance text-invert"
            >
              {dados.frase}
            </h2>
            {dados.apoio ? (
              <p className="mt-5 max-w-[56ch] text-body text-invert/70">{dados.apoio}</p>
            ) : null}
            <div className="mt-8">
              <Botao href={linkDoCta(dados.cta)} variante="claro">
                {dados.cta.rotulo}
              </Botao>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
