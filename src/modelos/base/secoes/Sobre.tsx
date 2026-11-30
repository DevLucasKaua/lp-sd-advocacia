import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "@/ui/Botao";
import { Cartao } from "@/ui/Cartao";
import { Figura } from "@/ui/Figura";
import { Parallax } from "@/ui/Parallax";
import { Reveal } from "@/ui/Reveal";
import { TituloSecao } from "@/ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"sobre"> };

/** Cartão com o texto à esquerda e o retrato à direita. O OAB entra aqui. */
export function Sobre({ id, dados }: Props) {
  const { advogado } = conteudo.escritorio;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-10 sm:py-14">
      <div className="mx-auto grid max-w-[1440px] gap-2 lg:grid-cols-[1.15fr_1fr]">
        <Reveal>
          <Cartao estatico className="flex h-full flex-col justify-between p-7 sm:p-10 lg:p-14">
            <div>
              <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
              <p className="micro mt-5 text-low">
                {advogado.nome}, {OAB}
                {advogado.tempoExperiencia ? ` · ${advogado.tempoExperiencia}` : ""}
              </p>
              <div className="mt-8 grid gap-6 text-small text-mid md:grid-cols-2 md:gap-8">
                {dados.paragrafos.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </div>
            <Botao href={linkDoCta(dados.cta)} externo className="mt-12 self-start">
              {dados.cta.rotulo}
            </Botao>
          </Cartao>
        </Reveal>

        <Reveal atraso={0.1}>
          <Parallax
            amplitude={5}
            className="h-full min-h-[22rem] overflow-hidden rounded-cartao border border-line lg:min-h-[28rem]"
          >
            <Figura imagem={conteudo.imagens.retrato} sizes="(min-width: 1024px) 42vw, 100vw" />
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}
