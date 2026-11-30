import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "@/ui/Botao";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { TituloSecao } from "@/ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"metodo"> };

/** As etapas do atendimento, separadas por régua de 1px e numeradas. */
export function Metodo({ id, dados }: Props) {
  const colunas =
    dados.etapas.length <= 3
      ? "xl:grid-cols-3"
      : dados.etapas.length === 4
        ? "xl:grid-cols-4"
        : "xl:grid-cols-5";
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
        </Reveal>
        <RevealGroup
          como="ol"
          className={`mt-10 grid border-t border-line sm:grid-cols-2 ${colunas}`}
        >
          {dados.etapas.map((etapa, i) => (
            <RevealItem
              key={etapa.titulo}
              como="li"
              className="group border-b border-line px-0 py-8 transition-colors duration-500 ease-dvsy hover:bg-panel sm:px-7 xl:border-l xl:first:border-l-0 xl:first:pl-0"
            >
              <span className="font-display text-h3 tracking-[0.12em] text-low transition-colors duration-500 ease-dvsy group-hover:text-hi">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 micro text-hi">{etapa.titulo}</h3>
              <p className="mt-3 max-w-[42ch] text-small text-mid">{etapa.descricao}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal atraso={0.1}>
          <Botao href={linkDoCta(dados.cta)} externo className="mt-10">
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
