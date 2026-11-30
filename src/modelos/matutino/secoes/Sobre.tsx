import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Figura } from "@/ui/Figura";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Deslize } from "../ui/Deslize";
import { Palavras } from "../ui/Palavras";
import { RevelaClip } from "../ui/RevelaClip";
import { Rotulo } from "../ui/Rotulo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"sobre"> };

/**
 * Duas fotos do advogado em alturas e velocidades diferentes (a grande abre
 * por clip-path, a pequena desliza por cima), o texto em primeira pessoa e a
 * assinatura em caixa alta com o registro.
 */
export function Sobre({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "Sobre");
  const { retrato, apoio } = conteudo.imagens;
  const segunda = apoio[1] ?? apoio[0];
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative overflow-hidden bg-canvas py-24 sm:py-36"
    >
      <div className="mx-auto grid max-w-[1500px] items-center gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <div className="relative pb-16 sm:pb-24 lg:pr-16">
          <RevelaClip className="aspect-[4/5] w-[86%] rounded-[2rem] bg-panel sm:w-[78%]">
            <Figura
              imagem={retrato}
              sizes="(min-width: 1024px) 38vw, 86vw"
              className="object-[50%_20%]"
            />
          </RevelaClip>
          {segunda ? (
            <Deslize distancia={70} className="absolute right-0 bottom-0 w-[46%] sm:w-[42%]">
              <div className="aspect-[3/4] overflow-hidden rounded-[1.5rem] border-[6px] border-canvas bg-panel shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]">
                <Figura
                  imagem={segunda}
                  sizes="(min-width: 1024px) 18vw, 42vw"
                  className="object-[50%_15%]"
                />
              </div>
            </Deslize>
          ) : null}
        </div>

        <div>
          <Reveal>
            <Rotulo numero={numero}>{rotulo}</Rotulo>
          </Reveal>
          <h2 id={`${id}-titulo`} className="mt-7 font-display text-h2 text-hi">
            <Palavras texto={dados.titulo} />
          </h2>
          <div className="mt-9 flex flex-col gap-5">
            {dados.paragrafos.map((p, i) => (
              <Reveal key={p.slice(0, 24)} atraso={i * 0.08}>
                <p className={i === 0 ? "text-lead text-hi/90" : "text-mid"}>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-10 flex flex-col gap-1 border-l border-line-2 pl-5">
              <span className="font-display text-[1.25rem] tracking-[0.14em] text-hi uppercase">
                {conteudo.escritorio.advogado.nome}
              </span>
              <span className="micro text-low">{OAB}</span>
            </div>
          </Reveal>
          <Reveal>
            <Botao href={linkDoCta(dados.cta)} className="mt-10">
              {dados.cta.rotulo}
            </Botao>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
