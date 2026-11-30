import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"metodo"> };

/** Linha do tempo: círculos numerados ligados por um fio no desktop, empilhados no celular. */
export function Metodo({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter bg-carbon py-14 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <TituloSecao id={id}>{dados.titulo}</TituloSecao>
        </Reveal>

        <div className="relative mt-10 md:mt-14">
          <div
            aria-hidden
            className="absolute inset-x-[12%] top-7 hidden h-px bg-line-2/60 md:block"
          />

          <RevealGroup
            como="ol"
            className="relative flex flex-col gap-10 md:flex-row md:justify-between md:gap-6"
            intervalo={0.12}
          >
            {dados.etapas.map((etapa, i) => (
              <RevealItem
                key={etapa.titulo}
                como="li"
                className="relative pl-[4.5rem] md:flex md:flex-1 md:flex-col md:pl-0"
              >
                <span
                  aria-hidden
                  className="absolute top-0 left-0 z-10 grid size-14 place-items-center rounded-full border-2 border-accent bg-carbon font-display text-[1.25rem] italic text-(--color-acento-texto) md:static md:mb-5"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-h3 font-semibold text-hi">{etapa.titulo}</h3>
                <p className="mt-2 max-w-[38ch] text-small text-mid">{etapa.descricao}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal atraso={0.15}>
          <div className="mt-10 flex justify-center md:mt-14">
            <Botao href={linkDoCta(dados.cta)} externo>
              {dados.cta.rotulo}
            </Botao>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
