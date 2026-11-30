import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "../ui/Botao";
import { CabecaSecao } from "../ui/CabecaSecao";
import { Reveal } from "../ui/Revela";

type Props = { id: string; dados: DadosDe<"faq"> };

/**
 * Perguntas em <details> nativo (teclado, leitor de tela e "abrir sem
 * JavaScript" de graça), com a primeira aberta, régua entre as linhas e o
 * sinal de mais que gira. A abertura anima onde há interpolate-size.
 * As mesmas perguntas alimentam o FAQPage do JsonLd.
 */
export function Faq({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <CabecaSecao id={id} titulo={dados.titulo} eyebrow={dados.eyebrow} reserva="Dúvidas" />
        <Reveal className="mt-12 md:mt-16 lg:ml-[calc((100%+2rem)/12*4)]">
          <div className="border-t border-line">
            {dados.perguntas.map((p, i) => (
              <details
                key={p.pergunta}
                name={`${id}-perguntas`}
                open={i === 0}
                className="cn-pergunta group border-b border-line"
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-6 py-6 text-left transition-colors duration-300 ease-dvsy hover:text-hi [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[1.25rem] leading-snug font-medium tracking-[-0.015em] text-hi">
                    {p.pergunta}
                  </h3>
                  <span
                    aria-hidden
                    className="relative mt-1.5 grid size-5 shrink-0 place-items-center text-hi"
                  >
                    <span className="absolute h-px w-4 bg-current" />
                    <span className="absolute h-4 w-px bg-current transition-transform duration-500 ease-dvsy group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <p className="max-w-[68ch] pr-10 pb-7 text-body text-mid">{p.resposta}</p>
              </details>
            ))}
          </div>
          <Botao href={linkDoCta(dados.cta)} variante="contorno" className="mt-10">
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
