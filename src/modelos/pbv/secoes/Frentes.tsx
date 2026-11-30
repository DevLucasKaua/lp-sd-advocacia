import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { SetaDiagonal } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { MarcaDagua } from "../ui/MarcaDagua";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"frentes"> };

/**
 * Papel off-white com as áreas em cartões de tinta, cada um com o cartão
 * greige torto atrás. Ao passar o ponteiro o da frente sobe e o
 * de trás gira mais. O nome da área: "Direito" fino, a matéria pesada.
 */
export function Frentes({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "Áreas");
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative isolate overflow-hidden bg-canvas py-24 sm:py-36"
    >
      <MarcaDagua palavra="atuação" className="absolute inset-x-0 top-10 -z-10 text-hi/5" />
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

        <RevealGroup className="mt-16 grid gap-10 sm:gap-12 md:grid-cols-2" intervalo={0.1}>
          {dados.itens.map((item, i) => {
            // "Direito" fino sobre a matéria pesada; outro nome vai inteiro pesado
            const materia = item.rotulo.match(/^Direito (.+)$/)?.[1];
            return (
              <RevealItem key={item.rotulo} className="pb-pilha-hover relative">
                <div
                  aria-hidden
                  className={`pb-pilha-fundo absolute inset-0 rounded-[20px] bg-[var(--pb-greige)] ${
                    i % 2 ? "rotate-[2.5deg]" : "-rotate-[2.5deg]"
                  }`}
                />
                <article
                  data-tinta
                  className="pb-pilha-frente relative flex h-full flex-col rounded-[20px] p-8 shadow-[0_30px_60px_-34px_rgb(10_16_22/0.7)] sm:p-10"
                >
                  <div className="flex items-start justify-between gap-6">
                    <span className="text-[0.95rem] font-extrabold tracking-[0.06em] text-low">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden className="h-[2px] w-10 rounded-full bg-[var(--pb-bronze)]" />
                  </div>
                  <h3 className="mt-10 text-[clamp(1.6rem,1.2rem+1.4vw,2.3rem)] leading-[1.05] text-hi uppercase">
                    {materia ? (
                      <>
                        <span className="block font-light">Direito</span>
                        <span className="block font-extrabold">{materia}</span>
                      </>
                    ) : (
                      <span className="font-extrabold">{item.rotulo}</span>
                    )}
                  </h3>
                  <p className="mt-6 max-w-[46ch] flex-1 font-light text-mid">{item.descricao}</p>
                  <a
                    href={linkDoCta(item.cta)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link mt-8 inline-flex min-h-11 items-center gap-3 self-start text-[0.95rem] font-semibold text-hi"
                  >
                    <span
                      className="link-regua"
                      style={{ "--regua-offset": "0.35rem" } as React.CSSProperties}
                    >
                      {item.cta.rotulo}
                    </span>
                    <SetaDiagonal className="size-3.5 transition-transform duration-500 ease-dvsy group-hover/link:rotate-45" />
                  </a>
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
