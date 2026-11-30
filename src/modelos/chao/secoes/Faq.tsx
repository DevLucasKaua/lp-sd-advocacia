import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "../ui/Botao";
import { Reveal } from "../ui/Revela";
import { Rotulo } from "../ui/Rotulo";
import { classeSecao, miolo } from "../ui/estilos";

type Props = { id: string; dados: DadosDe<"faq"> };

/**
 * Perguntas em <details> nativo (teclado e "abrir sem JavaScript" de
 * graça), exclusivas por `name`, com a primeira aberta. Título preso à
 * esquerda no desktop, lista à direita, fio entre as perguntas e um sinal
 * de mais que vira menos.
 */
export function Faq({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={classeSecao}>
      <div className={`${miolo} grid gap-12 lg:grid-cols-12 lg:gap-8`}>
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Rotulo texto={dados.eyebrow} className="mb-5" />
            <h2 id={`${id}-titulo`} className="max-w-[14ch] text-h2 text-hi">
              {dados.titulo}
            </h2>
            <Botao
              href={linkDoCta(dados.cta)}
              variante="contorno"
              className="mt-10 hidden lg:inline-flex"
            >
              {dados.cta.rotulo}
            </Botao>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-8">
          <div className="border-t border-line-2">
            {dados.perguntas.map((p, i) => (
              <details
                key={p.pergunta}
                name={`${id}-perguntas`}
                open={i === 0}
                className="ch-pergunta group border-b border-line-2"
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[clamp(1.2rem,1.1rem+0.4vw,1.45rem)] leading-snug text-hi">
                    {p.pergunta}
                  </h3>
                  <span
                    aria-hidden
                    className="relative mt-1.5 grid size-6 shrink-0 place-items-center text-hi"
                  >
                    <span className="absolute h-0.5 w-4 bg-current" />
                    <span className="absolute h-4 w-0.5 bg-current transition-transform duration-500 ease-dvsy group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <p className="max-w-[66ch] pr-10 pb-7 text-body text-mid">{p.resposta}</p>
              </details>
            ))}
          </div>
          <Botao href={linkDoCta(dados.cta)} variante="contorno" className="mt-10 lg:hidden">
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
