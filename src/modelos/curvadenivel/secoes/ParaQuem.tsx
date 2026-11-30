import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { WhatsApp } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "../ui/Revela";
import { Botao } from "../ui/Botao";
import { CabecaSecao } from "../ui/CabecaSecao";
import { Marco } from "../ui/Marco";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/**
 * Situações como os pontos de um levantamento: uma linha por situação, o
 * marco na sépia, a situação em sans grande e o detalhe à direita, fio
 * entre as linhas e um leve avanço do texto no hover.
 */
export function ParaQuem({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <CabecaSecao
          id={id}
          titulo={dados.titulo}
          eyebrow={dados.eyebrow}
          reserva="Para quem"
          introducao={dados.introducao}
        />
        <RevealGroup
          como="ul"
          className="mt-12 border-b border-line md:mt-16 lg:ml-[calc((100%+2rem)/12*4)]"
        >
          {dados.situacoes.map((s) => (
            <RevealItem
              key={s.titulo}
              como="li"
              className="group grid gap-x-6 gap-y-2 border-t border-line py-6 md:grid-cols-[1.2fr_1fr] md:py-7"
            >
              <h3 className="flex items-baseline gap-3.5 text-[1.3125rem] leading-snug font-medium tracking-[-0.015em] text-hi">
                <Marco className="cn-apoio size-3.5 shrink-0" />
                <span className="transition-transform duration-700 ease-dvsy group-hover:translate-x-1.5">
                  {s.titulo}
                </span>
              </h3>
              <p className="text-body text-mid">{s.apoio}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-10 flex flex-col gap-6 lg:ml-[calc((100%+2rem)/12*4)]">
          {dados.fechamento ? (
            <p className="max-w-[56ch] text-lead text-mid">{dados.fechamento}</p>
          ) : null}
          <Botao
            href={linkDoCta(dados.cta)}
            icone={<WhatsApp className="size-4" />}
            className="self-start"
          >
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
