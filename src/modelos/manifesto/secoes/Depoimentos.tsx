import type { DadosDe } from "@/conteudo/schema";
import { Aspas } from "@/ui/Icones";
import { Letreiro } from "../ui/Letreiro";
import { Palavras } from "../ui/Palavras";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/**
 * Relatos num letreiro lento (uma volta a cada ~25 s por relato) que para no
 * ponteiro, no foco e no botão. Com movimento reduzido viram uma grade.
 */
export function Depoimentos({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative overflow-hidden border-t border-line bg-canvas py-20 sm:py-28"
    >
      <div className="gutter mx-auto grid max-w-[1680px] gap-6 lg:grid-cols-[1fr_2fr]">
        <span aria-hidden />
        <h2 id={`${id}-titulo`} className="mf-titulo">
          <Palavras texto={dados.titulo} />
        </h2>
      </div>

      <Letreiro
        sobre="os relatos"
        duracao={Math.max(60, dados.itens.length * 26)}
        className="mt-16 sm:mt-24"
      >
        {Array.from({ length: Math.ceil(4 / dados.itens.length) }, (_, r) =>
          dados.itens.map((item) => (
            <figure
              key={`${r}-${item.autor}-${item.texto.slice(0, 12)}`}
              aria-hidden={r > 0 ? true : undefined}
              inert={r > 0 ? true : undefined}
              className={`${r > 0 ? "motion-reduce:hidden " : ""}mr-6 flex w-[min(84vw,30rem)] shrink-0 flex-col justify-between gap-10 border border-line bg-panel p-8 motion-reduce:mb-6 sm:mr-8 sm:p-10`}
            >
              <div>
                <Aspas className="size-8 text-[color:var(--mf-enfase)]" />
                <blockquote className="mt-6 text-[1.25rem] leading-[1.45] text-hi">
                  <p>{item.texto}</p>
                </blockquote>
              </div>
              <figcaption className="flex flex-col gap-1 border-t border-line pt-5">
                <span className="mf-display text-[1.4rem] text-hi">{item.autor}</span>
                {item.contexto ? (
                  <span className="mf-tecnico text-low">{item.contexto}</span>
                ) : null}
              </figcaption>
            </figure>
          )),
        )}
      </Letreiro>
    </section>
  );
}
