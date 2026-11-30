import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Figura } from "@/ui/Figura";
import { Reveal } from "@/ui/Reveal";
import { Acende } from "../ui/Acende";
import { Botao } from "../ui/Botao";
import { Fatos } from "../ui/Fatos";
import { Palavras } from "../ui/Palavras";
import { RevelaClip } from "../ui/RevelaClip";
import { Rotulo } from "../ui/Rotulo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"sobre"> };

/**
 * Quem defende: o retrato abre por clip-path com parallax por dentro, o
 * primeiro parágrafo é a declaração em corpo grande que acende palavra por
 * palavra na rolagem, e a assinatura fecha com o registro na OAB.
 */
export function Sobre({ id, dados }: Props) {
  const { rotulo } = marcaDaSecao(id, "Sobre");
  const { retrato } = conteudo.imagens;
  const [primeiro, ...resto] = dados.paragrafos;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative overflow-hidden border-t border-line bg-canvas py-24 sm:py-36"
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
          <Rotulo>{dados.eyebrow ?? rotulo}</Rotulo>
          <h2 id={`${id}-titulo`} className="mf-titulo">
            <Palavras texto={dados.titulo} enfase={dados.enfase} />
          </h2>
        </div>

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <RevelaClip className="aspect-[4/5] w-full max-w-[30rem] bg-panel">
              <Figura
                imagem={retrato}
                sizes="(min-width: 1024px) 30vw, 92vw"
                className="object-[50%_20%]"
              />
            </RevelaClip>
            <div className="mt-6 flex max-w-[30rem] items-baseline justify-between gap-4 border-t border-line pt-4">
              <span className="mf-display text-[1.6rem] text-hi">
                {conteudo.escritorio.advogado.nome}
              </span>
              <span className="mf-tecnico shrink-0 text-low">{OAB}</span>
            </div>
          </div>

          <div>
            <Acende
              texto={primeiro}
              className="text-[clamp(1.5rem,1.05rem+1.5vw,2.6rem)] leading-[1.22] font-[450] tracking-[-0.01em] text-hi"
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16">
              {resto.map((p, i) => (
                <Reveal key={p.slice(0, 24)} atraso={i * 0.08}>
                  <p className="text-mid">{p}</p>
                </Reveal>
              ))}
            </div>
            <Fatos fatos={dados.fatos} className="mt-12" />
            <Reveal>
              <Botao href={linkDoCta(dados.cta)} className="mt-12">
                {dados.cta.rotulo}
              </Botao>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
