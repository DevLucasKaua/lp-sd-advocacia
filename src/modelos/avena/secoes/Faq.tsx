import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "../ui/Botao";
import { Reveal } from "../ui/Revela";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"faq"> };

/**
 * Perguntas em <details> nativo (teclado e "abrir sem JavaScript" de graça,
 * sem framer-motion), exclusivas por `name`, com a primeira aberta, e o
 * sinal de mais num círculo fino que vira xis. As mesmas perguntas
 * alimentam o FAQPage do JsonLd.
 */
export function Faq({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative bg-carbon py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Titulo
            id={`${id}-titulo`}
            titulo={dados.titulo}
            eyebrow={dados.eyebrow}
            classeTitulo="max-w-[12ch]"
          />
          <Reveal atraso={0.1}>
            <Botao href={linkDoCta(dados.cta)} externo variante="linha" className="mt-10">
              {dados.cta.rotulo}
            </Botao>
          </Reveal>
        </div>
        <Reveal atraso={0.1}>
          <div className="border-t border-line">
            {dados.perguntas.map((p, i) => (
              <details
                key={p.pergunta}
                name={`${id}-perguntas`}
                open={i === 0}
                className="av-pergunta group border-b border-line"
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                  <h3 className="font-sans text-[clamp(1.125rem,1.05rem+0.35vw,1.3rem)] leading-[1.4] font-medium text-hi">
                    {p.pergunta}
                  </h3>
                  <span
                    aria-hidden
                    className="relative grid size-11 shrink-0 place-items-center rounded-full border border-line-2 text-hi transition-[transform,background-color] duration-500 ease-dvsy group-open:rotate-45 group-hover:bg-panel"
                  >
                    <span className="absolute h-px w-3.5 bg-current" />
                    <span className="absolute h-3.5 w-px bg-current" />
                  </span>
                </summary>
                <p className="max-w-[64ch] pr-14 pb-7 text-mid">{p.resposta}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
