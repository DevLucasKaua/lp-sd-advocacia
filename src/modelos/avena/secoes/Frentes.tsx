import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { Observador } from "../ui/Observador";
import { Selo } from "../ui/Selo";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"frentes"> };

/**
 * Veludo, título grande à esquerda, fio que desce até o selo e corre até a
 * introdução; depois as áreas em cartões numerados.
 */
export function Frentes({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-tom="veludo"
      className="grao gutter relative overflow-hidden bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Titulo
            id={`${id}-titulo`}
            titulo={dados.titulo}
            eyebrow={dados.eyebrow}
            enfase={dados.enfase}
            classeTitulo="max-w-[13ch]"
          />

          {dados.introducao ? (
            <Observador className="relative self-end lg:pb-4">
              <div className="flex items-start gap-5">
                <div className="relative hidden w-24 shrink-0 self-stretch sm:block">
                  <span aria-hidden className="fio-v absolute top-0 left-10 h-[58%]" />
                  <Selo
                    id="selo-frentes"
                    className="selo-entra absolute top-[52%] left-0 size-20"
                  />
                  <span
                    aria-hidden
                    className="fio-h absolute top-[calc(52%+2.5rem)] left-20 w-10"
                  />
                </div>
                <p className="max-w-[38ch] text-[1.2rem] leading-[1.6] text-hi sm:text-[1.3rem]">
                  {dados.introducao}
                </p>
              </div>
            </Observador>
          ) : null}
        </div>

        <RevealGroup
          como="ul"
          className="mt-20 grid gap-5 sm:mt-24 md:grid-cols-2 lg:grid-cols-3"
          intervalo={0.1}
        >
          {dados.itens.map((item, i) => (
            <RevealItem
              key={item.rotulo}
              como="li"
              className="group flex flex-col rounded-cartao border border-line bg-panel p-7 transition-colors duration-500 ease-dvsy hover:border-line-2 hover:bg-panel-hover sm:p-9"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-[2.2rem] leading-none text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.etiqueta ? (
                  <span className="rounded-full border border-line-2 px-3 py-1 text-[0.8rem] text-mid">
                    {item.etiqueta}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-8 font-display text-h3 text-hi">{item.rotulo}</h3>
              <p className="mt-4 text-mid">{item.descricao}</p>
              <a
                href={linkDoCta(item.cta)}
                target="_blank"
                rel="noopener noreferrer"
                className="link-regua mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-8 font-medium text-hi"
                style={{ "--regua-offset": "0.35rem" } as React.CSSProperties}
              >
                {item.cta.rotulo}
                <span aria-hidden>→</span>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
