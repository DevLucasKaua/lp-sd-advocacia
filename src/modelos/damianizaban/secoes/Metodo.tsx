import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Balao, Bussola, Carimbo, Documento, Lupa } from "../ui/Icones";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"metodo"> };

/** Um ícone por etapa, na ordem em que o atendimento costuma acontecer. */
const ICONES = [Balao, Lupa, Bussola, Documento, Carimbo];

/**
 * Seção escura com a linha do tempo do atendimento: vertical no celular,
 * horizontal a partir de md, com a mesma marcação. Ícone em caixa arredondada,
 * número grande em Oswald, título em caixa alta condensada e texto. O CTA
 * fica à direita do título.
 */
export function Metodo({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-escuro=""
      className="bg-canvas py-14 md:py-20 lg:py-28"
    >
      <div className="gutter mx-auto max-w-6xl">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
          <TituloSecao id={`${id}-titulo`} className="max-w-2xl">
            {dados.titulo}
          </TituloSecao>
          <Botao
            href={linkDoCta(dados.cta)}
            externo
            variante="contorno"
            className="shrink-0 self-start md:self-auto"
          >
            {dados.cta.rotulo}
          </Botao>
        </Reveal>

        <RevealGroup
          como="ol"
          intervalo={0.08}
          className="relative mt-10 flex list-none flex-col gap-10 md:mt-14 md:flex-row md:justify-between md:gap-2"
        >
          <span
            aria-hidden
            className="absolute top-7 bottom-7 left-7 border-l border-dashed border-hi/30 md:top-7 md:right-8 md:bottom-auto md:left-8 md:border-t md:border-l-0"
          />
          {dados.etapas.map((etapa, indice) => {
            const Icone = ICONES[indice] ?? Carimbo;
            return (
              <RevealItem
                key={etapa.titulo}
                como="li"
                className="relative z-10 flex gap-5 md:flex-1 md:flex-col md:items-center md:gap-0 md:px-1 md:text-center"
              >
                <span className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-hi/80 bg-canvas">
                  <Icone className="size-6 text-hi" />
                </span>
                <div className="pt-1 md:flex md:flex-col md:items-center md:pt-0">
                  <span aria-hidden className="caps block text-3xl text-low md:mt-4">
                    {String(indice + 1).padStart(2, "0")}
                  </span>
                  <h3 className="caps mt-1 text-small font-semibold tracking-[0.06em] text-hi">
                    {etapa.titulo}
                  </h3>
                  <p className="mt-2 max-w-[38ch] text-mid">{etapa.descricao}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
