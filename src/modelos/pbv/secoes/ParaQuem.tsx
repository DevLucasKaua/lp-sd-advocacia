import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";
import { Selo } from "../ui/Selo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/**
 * Papel: as situações em linhas largas, a frase do cliente em primeira
 * pessoa e pesada. Ao passar o ponteiro, a tinta enche a linha da esquerda
 * para a direita e o texto vira claro.
 */
export function ParaQuem({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "Para quem");
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-canvas py-24 sm:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Reveal>
              <Rotulo numero={numero}>{rotulo}</Rotulo>
            </Reveal>
            <h2
              id={`${id}-titulo`}
              className="mt-7 max-w-[20ch] font-display text-h2 font-light tracking-[-0.02em] text-hi"
            >
              <Palavras texto={dados.titulo} />
            </h2>
          </div>
          <p className="text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] text-hi lg:pb-3">
            <Selo inclinacao={-3}>reconhece a sua?</Selo>
          </p>
        </div>

        <RevealGroup como="ol" className="mt-16 border-t border-line-2" intervalo={0.06}>
          {dados.situacoes.map((s, i) => (
            <RevealItem
              key={s.titulo}
              como="li"
              className="group relative isolate overflow-hidden border-b border-line-2"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-left scale-x-0 bg-accent transition-transform duration-700 ease-dvsy group-hover:scale-x-100"
              />
              <div className="grid gap-3 px-1 py-8 transition-colors duration-500 ease-dvsy sm:grid-cols-[4rem_1fr_1fr] sm:items-baseline sm:gap-8 sm:px-6 lg:py-10">
                <span className="text-[0.95rem] font-extrabold tracking-[0.06em] text-low transition-colors duration-500 group-hover:text-on-accent/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[clamp(1.2rem,1rem+0.8vw,1.6rem)] leading-snug font-bold text-hi transition-colors duration-500 group-hover:text-on-accent">
                  “{s.titulo}”
                </h3>
                <p className="max-w-[48ch] font-light text-mid transition-colors duration-500 group-hover:text-on-accent/85">
                  {s.apoio}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal>
          <Botao href={linkDoCta(dados.cta)} className="mt-12">
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
