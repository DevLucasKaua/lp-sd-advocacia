import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Moldura } from "../ui/Moldura";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"sobre"> };

/** Retrato 4:5 à esquerda, título, nome com OAB em caixa alta e texto à direita. */
export function Sobre({ id, dados }: Props) {
  const { advogado } = conteudo.escritorio;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 md:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
        <Reveal como="figure" className="mx-auto max-w-md lg:col-span-6 lg:mx-0 lg:max-w-none">
          <Moldura
            imagem={conteudo.imagens.retrato}
            sizes="(min-width: 1024px) 45vw, (min-width: 640px) 28rem, 100vw"
            className="aspect-[4/5] w-full"
            amplitude={2}
            posicao="object-[50%_20%]"
          />
        </Reveal>

        <div className="mt-12 lg:col-span-6 lg:mt-0 lg:pl-4">
          <Reveal>
            <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
            <p className="micro mt-4 text-mid">
              {advogado.nome} · {OAB}
              {advogado.tempoExperiencia ? ` · ${advogado.tempoExperiencia}` : ""}
            </p>
            <div className="mt-6 flex flex-col gap-4 text-body text-mid">
              {dados.paragrafos.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal className="mt-8">
            <Botao href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</Botao>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
