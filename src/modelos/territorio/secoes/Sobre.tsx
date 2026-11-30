import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { WhatsApp } from "@/ui/Icones";
import { Reveal } from "../ui/Revela";
import { Botao } from "../ui/Botao";
import { ComEnfase } from "../ui/Enfase";
import { Ficha } from "../ui/Ficha";
import { FotoClip } from "../ui/FotoClip";
import { rotuloDaSecao } from "../ui/indice";
import { Rotulo } from "../ui/Rotulo";

type Props = { id: string; dados: DadosDe<"sobre"> };

/**
 * Ensaio do escritório: o retrato em 3:4 nas cinco colunas da esquerda,
 * abrindo de lado, e o texto em coluna estreita deslocada à direita, com
 * os fatos numa ficha chave-valor. O retrato é sempre em cor.
 */
export function Sobre({ id, dados }: Props) {
  const { escritorio, imagens } = conteudo;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-20 md:py-28 lg:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-12 border-t border-line pt-5 md:grid-cols-12 md:gap-8">
        <FotoClip
          imagem={imagens.retrato}
          sizes="(min-width: 768px) 40vw, 100vw"
          proporcao="aspect-[3/4]"
          direcao="lado"
          posicao="object-[center_25%]"
          className="md:col-span-5 md:mt-14"
          legenda={
            <>
              <span>{escritorio.advogado.nome}</span>
              <span>{OAB}</span>
            </>
          }
        />

        <Reveal className="md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8">
          <Rotulo texto={rotuloDaSecao(id, dados.eyebrow, "Escritório")} />
          <h2 id={`${id}-titulo`} className="mt-10 max-w-[18ch] text-h2 text-hi md:mt-14">
            <ComEnfase texto={dados.titulo} enfase={dados.enfase} />
          </h2>
          <div className="mt-8 flex flex-col gap-5 text-body text-mid">
            {dados.paragrafos.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
          {dados.fatos?.length ? (
            <Ficha
              className="mt-10"
              linhas={dados.fatos.map((f, i) => ({
                chave: f.rotulo ?? `Dado ${i + 1}`,
                valor: f.legenda ? `${f.valor} (${f.legenda})` : f.valor,
              }))}
            />
          ) : null}
          <Botao
            href={linkDoCta(dados.cta)}
            icone={<WhatsApp className="size-4" />}
            className="mt-10"
          >
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
