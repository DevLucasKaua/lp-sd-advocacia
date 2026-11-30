import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "../ui/Revela";
import { Botao } from "../ui/Botao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/** Papel marfim: título fixo à esquerda e as situações em linhas numeradas. */
export function ParaQuem({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Titulo
            id={`${id}-titulo`}
            titulo={dados.titulo}
            eyebrow={dados.eyebrow}
            classeTitulo="max-w-[14ch]"
          />
          {dados.introducao ? (
            <Reveal atraso={0.1}>
              <p className="mt-8 max-w-[40ch] text-lead text-mid">{dados.introducao}</p>
            </Reveal>
          ) : null}
        </div>

        <div>
          <RevealGroup como="ol" className="border-t border-line" intervalo={0.08}>
            {dados.situacoes.map((s, i) => (
              <RevealItem
                key={s.titulo}
                como="li"
                className="grid grid-cols-[3.2rem_1fr] gap-x-4 border-b border-line py-7 sm:grid-cols-[4.5rem_1fr]"
              >
                <span className="font-display text-[2rem] leading-none text-line-2 sm:text-[2.6rem]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  {s.rotulo ? <p className="micro text-low">{s.rotulo}</p> : null}
                  <h3 className="mt-2 font-display text-h3 text-hi">{s.titulo}</h3>
                  <p className="mt-2 max-w-[54ch] text-mid">{s.apoio}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            {dados.fechamento ? (
              <p className="max-w-[40ch] text-[1.1rem] text-hi">{dados.fechamento}</p>
            ) : null}
            <Botao href={linkDoCta(dados.cta)} externo whatsapp className="shrink-0">
              {dados.cta.rotulo}
            </Botao>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
