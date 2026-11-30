import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Listras } from "../ui/Listras";
import { TextoAceso } from "../ui/TextoAceso";

type Props = { id: string; dados: DadosDe<"destaque"> };

/**
 * Pausa entre os blocos: uma frase grande que acende palavra por palavra com
 * a rolagem, sobre as listras do monograma em tamanho de parede.
 */
export function Destaque({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-label={dados.frase}
      className="mt-grao gutter relative isolate overflow-hidden bg-carbon py-28 sm:py-40"
    >
      <Listras className="absolute top-1/2 right-[-6%] -z-10 h-[130%] w-auto -translate-y-1/2 text-hi/[0.07]" />
      <div className="relative z-10 mx-auto max-w-[1500px]">
        <TextoAceso
          texto={dados.frase}
          className="max-w-[22ch] font-display text-[clamp(2rem,1rem+4.2vw,4.9rem)] leading-[1.08] text-hi"
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          {dados.apoio ? (
            <Reveal>
              <p className="max-w-[52ch] text-lead text-mid">{dados.apoio}</p>
            </Reveal>
          ) : (
            <span />
          )}
          <Reveal>
            <Botao href={linkDoCta(dados.cta)} variante="contorno">
              {dados.cta.rotulo}
            </Botao>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
