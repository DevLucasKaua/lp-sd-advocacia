import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"metodo"> };

/**
 * Faixa escura com a linha do tempo do atendimento: horizontal no desktop,
 * vertical no celular, com a linha pontilhada trocando de orientação junto.
 * Cada etapa abre com a caixa numerada, o título em caixa alta condensada e
 * a descrição; o CTA fecha a seção.
 */
export function Metodo({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="ls-escuro py-14 md:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
        </Reveal>

        <RevealGroup
          como="ol"
          className="relative mt-10 flex list-none flex-col gap-10 md:mt-14 md:flex-row md:justify-between md:gap-4"
        >
          <span
            aria-hidden
            className="absolute top-7 bottom-7 left-7 border-l border-dashed border-hi/30 md:top-7 md:right-8 md:bottom-auto md:left-8 md:border-t md:border-l-0"
          />
          {dados.etapas.map((etapa, indice) => (
            <RevealItem
              key={etapa.titulo}
              como="li"
              className="relative z-10 flex gap-5 md:flex-1 md:flex-col md:items-center md:gap-0 md:px-1 md:text-center"
            >
              <span className="ls-caps flex size-14 shrink-0 items-center justify-center rounded-xl border border-hi/80 bg-canvas text-xl font-medium text-hi">
                {String(indice + 1).padStart(2, "0")}
              </span>
              <div className="pt-1 md:flex md:flex-col md:items-center md:pt-5">
                <h3 className="ls-caps text-[0.9375rem] font-semibold text-hi hyphens-auto">
                  {etapa.titulo}
                </h3>
                <p className="mt-2 max-w-[36ch] text-mid">{etapa.descricao}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal atraso={0.1}>
          <Botao href={linkDoCta(dados.cta)} externo className="mt-12">
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
