import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Parallax } from "@/ui/Parallax";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Duotone } from "../ui/Duotone";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"sobre"> };

/**
 * Espelho do hero: o retrato ocupa a faixa esquerda da seção de ponta a
 * ponta (parallax sutil) e se funde ao fundo pela máscara .ls-sobre-foto,
 * à direita e nas bordas de cima e de baixo; o texto corre à direita.
 * No celular o retrato vira um bloco entre o título e os parágrafos.
 */
export function Sobre({ id, dados }: Props) {
  const { advogado } = conteudo.escritorio;
  const retrato = conteudo.imagens.retrato;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="relative bg-canvas">
      <div className="ls-sobre-foto absolute inset-y-0 left-0 hidden w-[40%] overflow-hidden lg:block">
        <Parallax amplitude={3} className="absolute inset-0">
          <Duotone
            imagem={retrato}
            sizes="40vw"
            className="h-full w-full"
            veu="taupe"
            opacidade={0.5}
          />
        </Parallax>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-20 lg:py-28">
        <div className="lg:ml-[44%]">
          <Reveal>
            <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
            <p className="micro mt-4 text-low">
              {advogado.nome}, {OAB}
              {advogado.tempoExperiencia ? ` · ${advogado.tempoExperiencia}` : ""}
            </p>
          </Reveal>

          <Reveal atraso={0.06} className="lg:hidden">
            <Duotone
              imagem={retrato}
              sizes="90vw"
              className="mt-8 aspect-[4/5] w-full rounded-cartao sm:aspect-[4/3]"
              veu="taupe"
              opacidade={0.5}
            />
          </Reveal>

          <Reveal atraso={0.1}>
            <div className="mt-8 flex flex-col gap-5 text-mid md:mt-10">
              {dados.paragrafos.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            <Botao href={linkDoCta(dados.cta)} externo className="mt-8">
              {dados.cta.rotulo}
            </Botao>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
