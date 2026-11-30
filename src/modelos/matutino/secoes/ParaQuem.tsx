import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/**
 * Faixa de papel: cada situação é uma frase em primeira pessoa, entre aspas,
 * em cartão de fio fino. O cartão sobe e escurece a borda ao passar o
 * ponteiro; o marcador vira um visto.
 */
export function ParaQuem({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "Para quem");
  return (
    <section
      id={id}
      data-papel
      aria-labelledby={`${id}-titulo`}
      className="gutter relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Reveal>
              <Rotulo numero={numero}>{rotulo}</Rotulo>
            </Reveal>
            <h2 id={`${id}-titulo`} className="mt-7 max-w-[18ch] font-display text-h2 text-hi">
              <Palavras texto={dados.titulo} />
            </h2>
          </div>
          {dados.cta ? (
            <Reveal className="lg:justify-self-end">
              <Botao href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</Botao>
            </Reveal>
          ) : null}
        </div>

        <RevealGroup
          como="ul"
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          intervalo={0.1}
        >
          {dados.situacoes.map((s, i) => (
            <RevealItem como="li" key={s.titulo} className={i === 0 ? "lg:row-span-2" : ""}>
              <article
                className={`group flex h-full flex-col justify-between gap-10 rounded-[1.75rem] border border-line bg-panel p-8 transition-[transform,border-color,box-shadow] duration-700 ease-dvsy hover:-translate-y-1.5 hover:border-line-2 hover:shadow-[0_30px_60px_-30px_rgb(22_22_23/0.35)] sm:p-9 ${
                  i === 0 ? "lg:bg-accent lg:text-on-accent" : ""
                }`}
              >
                <span
                  aria-hidden
                  className={`grid size-11 place-items-center rounded-full border transition-colors duration-500 ${
                    i === 0
                      ? "border-line-2 lg:border-on-accent/30"
                      : "border-line-2 group-hover:border-hi group-hover:bg-hi group-hover:text-canvas"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.6}
                  >
                    <path d="M5 12.5l4.2 4.2L19 7" />
                  </svg>
                </span>
                <div>
                  <h3
                    className={`font-display leading-snug ${
                      i === 0
                        ? "text-[clamp(1.4rem,1rem+1.6vw,2.4rem)] text-hi lg:text-on-accent"
                        : "text-[1.4rem] text-hi"
                    }`}
                  >
                    “{s.titulo}”
                  </h3>
                  <p className={`mt-4 ${i === 0 ? "text-mid lg:text-on-accent/75" : "text-mid"}`}>
                    {s.apoio}
                  </p>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
