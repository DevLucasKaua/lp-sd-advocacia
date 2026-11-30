import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { LinhaDoTempo } from "../ui/LinhaDoTempo";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"metodo"> };

/** Faixa de papel com as etapas numa linha do tempo que enche com a rolagem. */
export function Metodo({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "Como funciona");
  return (
    <section
      id={id}
      data-papel
      aria-labelledby={`${id}-titulo`}
      className="gutter relative py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Rotulo numero={numero}>{rotulo}</Rotulo>
          </Reveal>
          <h2 id={`${id}-titulo`} className="mt-7 max-w-[14ch] font-display text-h2 text-hi">
            <Palavras texto={dados.titulo} />
          </h2>
          {dados.cta ? (
            <Reveal>
              <Botao href={linkDoCta(dados.cta)} className="mt-10">
                {dados.cta.rotulo}
              </Botao>
            </Reveal>
          ) : null}
        </div>

        <LinhaDoTempo>
          <RevealGroup como="ol" className="flex flex-col gap-12" intervalo={0.14}>
            {dados.etapas.map((etapa, i) => (
              <RevealItem
                como="li"
                key={etapa.titulo}
                className="relative grid grid-cols-[2.75rem_1fr] gap-6"
              >
                <span className="relative z-10 grid size-11 place-items-center rounded-full border border-line-2 bg-canvas font-display text-[0.95rem] text-hi">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pt-1.5">
                  <h3 className="font-display text-[1.6rem] leading-tight text-hi">
                    {etapa.titulo}
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-mid">{etapa.descricao}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </LinhaDoTempo>
      </div>
    </section>
  );
}
