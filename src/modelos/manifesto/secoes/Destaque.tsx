import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { Acende } from "../ui/Acende";
import { Botao } from "../ui/Botao";
import { Fatos } from "../ui/Fatos";

type Props = { id: string; dados: DadosDe<"destaque"> };

/**
 * A frase do manifesto em faixa própria (acento afundado no preto, ou a
 * faixa escura da marca), em display enorme que acende palavra por palavra
 * enquanto a rolagem a atravessa.
 */
export function Destaque({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-faixa
      className="mf-grao gutter relative isolate overflow-hidden py-28 sm:py-40"
    >
      <div className="relative z-10 mx-auto max-w-[1680px]">
        <Acende
          como="h2"
          id={`${id}-titulo`}
          texto={dados.frase}
          enfase={dados.enfase}
          piso={0.6}
          className="mf-display max-w-[18ch] text-[clamp(2.8rem,1rem+7vw,9rem)] text-hi"
        />
        <div className="mt-14 grid gap-10 border-t border-line pt-10 lg:grid-cols-[1fr_auto] lg:items-end">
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
