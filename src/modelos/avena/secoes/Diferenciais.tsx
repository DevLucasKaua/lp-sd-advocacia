import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "../ui/Revela";
import { Observador } from "../ui/Observador";
import { Selo } from "../ui/Selo";
import { Etiqueta, Palavras } from "../ui/Texto";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

/**
 * Papel névoa com caligrafia em relevo, título com fio até o selo e a lista
 * com setas. A introdução vira a caixa areia.
 */
export function Diferenciais({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-tom="nevoa"
      className="caligrafia gutter relative overflow-hidden bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div>
          <Observador className="relative">
            {dados.eyebrow ? <Etiqueta className="mb-6">{dados.eyebrow}</Etiqueta> : null}
            <div className="flex items-start gap-6">
              <h2 id={`${id}-titulo`} className="text-h2 max-w-[11ch] text-hi">
                <Palavras texto={dados.titulo} enfase={dados.enfase} />
              </h2>
              <div aria-hidden className="relative mt-6 hidden h-24 flex-1 sm:block">
                <span className="fio-h absolute top-10 left-0 w-[calc(100%-4.5rem)]" />
                <Selo
                  id="selo-diferenciais"
                  className="selo-entra absolute top-0 right-0 size-20"
                />
              </div>
            </div>
          </Observador>

          {dados.introducao ? (
            <Reveal atraso={0.15}>
              <p
                data-tom="areia"
                className="mt-12 max-w-[34ch] rounded-cartao bg-canvas px-7 py-6 text-[1.15rem] leading-[1.55] font-medium text-hi"
              >
                {dados.introducao}
              </p>
            </Reveal>
          ) : null}
        </div>

        <RevealGroup como="ol" className="flex flex-col lg:pt-4" intervalo={0.12}>
          {dados.itens.map((item) => (
            <RevealItem
              key={item.rotulo}
              como="li"
              className="border-t border-line-2 py-8 first:border-t-0 first:pt-0 lg:first:pt-2"
            >
              <h3 className="seta font-sans text-[1.25rem] leading-snug font-semibold tracking-normal text-hi sm:text-[1.35rem]">
                {item.rotulo}
              </h3>
              <p className="mt-3 max-w-[52ch] text-mid">{item.descricao}</p>
              <a
                href={linkDoCta(item.cta)}
                target="_blank"
                rel="noopener noreferrer"
                className="link-regua mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-hi"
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
