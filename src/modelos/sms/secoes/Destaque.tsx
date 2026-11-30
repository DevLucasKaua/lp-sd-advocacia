import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { Acende } from "../ui/Acende";
import { Balanca } from "../ui/Balanca";
import { Botao } from "../ui/Botao";
import { Fatos } from "../ui/Fatos";

type Props = { id: string; dados: DadosDe<"destaque"> };

/**
 * A frase em faixa cheia da cor da marca (bege por padrão), com a tinta
 * grafite, em display enorme que acende palavra por palavra enquanto a
 * rolagem a atravessa; a balança em traço fino assina a faixa no desktop.
 */
export function Destaque({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-faixa
      className="mf-grao gutter relative isolate overflow-hidden py-28 sm:py-40"
    >
      <Balanca className="pointer-events-none absolute right-[-4%] bottom-[-4%] hidden h-[82%] w-auto text-hi opacity-55 lg:block xl:right-[2%]" />
      <div className="relative z-10 mx-auto max-w-[1680px]">
        <Acende
          como="h2"
          id={`${id}-titulo`}
          texto={dados.frase}
          enfase={dados.enfase}
          piso={0.6}
          className="mf-display max-w-[17ch] text-[clamp(2.6rem,1rem+5.6vw,7.4rem)] text-hi lg:max-w-[16ch]"
        />
        <div className="mt-14 flex flex-col items-start gap-10 border-t border-line pt-10 lg:max-w-[52%]">
          <div>
            {dados.apoio ? <p className="max-w-[52ch] text-lead text-mid">{dados.apoio}</p> : null}
            <Fatos fatos={dados.fatos} className="mt-10" />
          </div>
          <Reveal className="flex flex-wrap items-stretch gap-4">
            {dados.chamada ? (
              <div className="flex min-h-14 flex-col justify-center border border-line-2 px-5 py-2">
                <span className="mf-tecnico text-low">{dados.chamada.kicker}</span>
                <span className="mf-display text-[1.6rem] text-hi">{dados.chamada.valor}</span>
              </div>
            ) : null}
            <Botao href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</Botao>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
