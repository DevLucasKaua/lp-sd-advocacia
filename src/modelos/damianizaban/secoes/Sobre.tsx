import { conteudo, linkDoCta, OAB, retratoReal } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Figura } from "@/ui/Figura";
import { Parallax } from "@/ui/Parallax";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Duotone } from "../ui/Duotone";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"sobre"> };

/**
 * Seção clara de autoridade: título, nome com OAB em caixa alta condensada,
 * parágrafos e CTA de contorno à esquerda; o retrato à direita, em moldura
 * 4:5 arredondada com parallax leve e zoom sutil no hover. Duotone só no
 * acervo: a foto real do cliente fica sempre em cor.
 */
export function Sobre({ id, dados }: Props) {
  const { advogado } = conteudo.escritorio;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="bg-canvas py-14 md:py-20 lg:py-28">
      <div className="gutter mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
        <Reveal>
          <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
          <p className="micro mt-5 text-low">
            {advogado.nome}, {OAB}
            {advogado.tempoExperiencia ? ` · ${advogado.tempoExperiencia}` : ""}
          </p>
          <div className="mt-6 flex max-w-xl flex-col gap-5 text-mid">
            {dados.paragrafos.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <Botao href={linkDoCta(dados.cta)} externo variante="contorno" className="mt-8">
            {dados.cta.rotulo}
          </Botao>
        </Reveal>

        <Reveal atraso={0.1} como="figure" className="group">
          <Parallax amplitude={5} className="aspect-[4/5] overflow-hidden rounded-cartao">
            {retratoReal ? (
              <div className="h-full w-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]">
                <Figura
                  imagem={conteudo.imagens.retrato}
                  sizes="(min-width: 1024px) 45vw, 90vw"
                  className="object-[50%_20%]"
                />
              </div>
            ) : (
              <Duotone
                className="h-full w-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                camada="plano"
                intensidade={0.45}
              >
                <Figura
                  imagem={conteudo.imagens.retrato}
                  sizes="(min-width: 1024px) 45vw, 90vw"
                  className="object-[50%_20%]"
                />
              </Duotone>
            )}
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}
