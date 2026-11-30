import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "../ui/Revela";
import { CabecaSecao } from "../ui/CabecaSecao";
import { Marco } from "../ui/Marco";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/**
 * Relatos: o primeiro em corpo grande, com o marco na sépia como aspa; os
 * demais em colunas estreitas com fio no topo. Autor e contexto em mono.
 */
export function Depoimentos({ id, dados }: Props) {
  const [primeiro, ...resto] = dados.itens;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <CabecaSecao id={id} titulo={dados.titulo} reserva="Relatos" />
        <Reveal className="mt-14 md:mt-20 lg:ml-[calc((100%+2rem)/12*4)] lg:max-w-[52rem]">
          <figure>
            <Marco cheio className="cn-apoio mb-6 size-5" />
            <blockquote className="text-[clamp(1.4rem,1.05rem+1.4vw,2.25rem)] leading-[1.25] font-medium tracking-[-0.02em] text-hi">
              <p>{primeiro.texto}</p>
            </blockquote>
            <figcaption className="cn-mono mt-6 flex flex-wrap gap-x-4 text-low">
              <span className="cn-apoio">{primeiro.autor}</span>
              {primeiro.contexto ? <span>{primeiro.contexto}</span> : null}
            </figcaption>
          </figure>
        </Reveal>
        {resto.length ? (
          <RevealGroup
            como="ul"
            className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:ml-[calc((100%+2rem)/12*4)]"
          >
            {resto.map((d) => (
              <RevealItem key={d.autor + d.texto.slice(0, 12)} como="li">
                <figure className="border-t border-line pt-5">
                  <blockquote className="text-body text-hi">
                    <p>{d.texto}</p>
                  </blockquote>
                  <figcaption className="cn-mono mt-4 flex flex-wrap gap-x-3 text-low">
                    <span className="cn-apoio">{d.autor}</span>
                    {d.contexto ? <span>{d.contexto}</span> : null}
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </RevealGroup>
        ) : null}
      </div>
    </section>
  );
}
