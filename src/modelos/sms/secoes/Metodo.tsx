import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { LinhaProgresso } from "../ui/LinhaProgresso";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";

type Props = { id: string; dados: DadosDe<"metodo"> };

/**
 * Método em linha do tempo: o título fica preso à esquerda enquanto as
 * etapas passam à direita sobre um fio que enche de acento com a rolagem.
 */
export function Metodo({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative border-t border-line bg-canvas py-24 sm:py-36"
    >
      <div className="mx-auto grid max-w-[1680px] gap-16 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          {dados.eyebrow ? <Rotulo>{dados.eyebrow}</Rotulo> : null}
          <h2 id={`${id}-titulo`} className="mf-titulo mt-6">
            <Palavras texto={dados.titulo} enfase={dados.enfase} />
          </h2>
          {dados.introducao ? (
            <p className="mt-8 max-w-[44ch] text-lead text-mid">{dados.introducao}</p>
          ) : null}
          <Reveal>
            <Botao href={linkDoCta(dados.cta)} className="mt-10">
              {dados.cta.rotulo}
            </Botao>
          </Reveal>
        </div>

        <div>
          <LinhaProgresso>
            <RevealGroup como="ol" intervalo={0.08}>
              {dados.etapas.map((etapa, i) => (
                <RevealItem
                  key={etapa.titulo}
                  como="li"
                  className="relative pb-14 pl-10 last:pb-0 sm:pl-16"
                >
                  <span
                    aria-hidden
                    className="absolute top-3 left-0 size-2.5 -translate-x-1/2 rotate-45 bg-accent"
                  />
                  <span className="mf-tecnico text-[color:var(--mf-apoio)]">
                    Etapa {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mf-display mt-3 text-[clamp(2rem,1.3rem+2vw,3.4rem)] text-hi">
                    {etapa.titulo}
                  </h3>
                  <p className="mt-4 max-w-[48ch] text-mid">{etapa.descricao}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </LinhaProgresso>

          {dados.documentos ? (
            <Reveal>
              <div className="mt-16 border border-line p-7 sm:p-10">
                <h3 className="mf-tecnico text-hi">{dados.documentos.titulo}</h3>
                <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {dados.documentos.itens.map((doc) => (
                    <li key={doc} className="flex items-baseline gap-3 text-mid">
                      <span
                        aria-hidden
                        className="size-1.5 shrink-0 translate-y-[-0.2em] bg-accent"
                      />
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
