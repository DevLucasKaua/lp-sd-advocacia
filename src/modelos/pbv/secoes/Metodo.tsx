import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";
import { Trilho } from "../ui/Trilho";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"metodo"> };

/** Papel: as etapas presas num fio de tinta que se preenche com a rolagem. */
export function Metodo({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "Como atuamos");
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-canvas py-24 sm:py-36">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <Rotulo numero={numero}>{rotulo}</Rotulo>
        </Reveal>
        <h2
          id={`${id}-titulo`}
          className="mt-7 max-w-[18ch] font-display text-h2 font-light tracking-[-0.02em] text-hi"
        >
          <Palavras texto={dados.titulo} />
        </h2>

        <Trilho className="mt-16 sm:mt-20">
          <RevealGroup
            como="ol"
            className="grid gap-12 md:auto-cols-fr md:grid-flow-col md:gap-8"
            intervalo={0.12}
          >
            {dados.etapas.map((etapa, i) => (
              <RevealItem
                key={etapa.titulo}
                como="li"
                className="relative grid grid-cols-[2.75rem_1fr] gap-6 md:block"
              >
                <span className="relative z-10 grid size-11 place-items-center rounded-[12px] bg-accent text-[0.95rem] font-extrabold text-on-accent shadow-[0_12px_24px_-14px_rgb(10_16_22/0.7)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="md:mt-8 md:pr-6">
                  <h3 className="text-[1.25rem] leading-snug font-extrabold text-hi uppercase">
                    {etapa.titulo}
                  </h3>
                  <p className="mt-3 max-w-[34ch] font-light text-mid">{etapa.descricao}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Trilho>

        <Reveal>
          <Botao href={linkDoCta(dados.cta)} className="mt-14">
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
