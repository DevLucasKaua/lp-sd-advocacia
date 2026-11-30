import type { DadosDe } from "@/conteudo/schema";
import { Cabeca } from "../ui/Cabeca";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { classeSecao, estrada, miolo } from "../ui/estilos";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/**
 * Relatos em cartões de barro encaixados como lotes, com as aspas grandes
 * na cor de ênfase. O primeiro relato é mais largo (abre a leitura).
 */
export function Depoimentos({ id, dados }: Props) {
  const impar = dados.itens.length % 2 === 1;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={classeSecao}>
      <div className={miolo}>
        <Cabeca id={id} titulo={dados.titulo} />
        <RevealGroup
          como="ul"
          className={`mt-12 grid md:mt-16 md:grid-cols-2 lg:grid-cols-12 ${estrada}`}
        >
          {dados.itens.map((d, i) => (
            <RevealItem
              key={d.autor + d.texto.slice(0, 12)}
              como="li"
              className={`ch-lote ch-lote-barro flex flex-col p-7 md:p-9 ${
                i === 0 ? "lg:col-span-7" : i === 1 ? "lg:col-span-5" : "lg:col-span-6"
              } ${impar && i === dados.itens.length - 1 ? "md:col-span-2 lg:col-span-12" : ""}`}
            >
              <figure className="flex h-full flex-col">
                <span
                  aria-hidden
                  className="ch-enfase block h-12 font-display text-[5rem] leading-[0.9] font-semibold"
                >
                  &ldquo;
                </span>
                <blockquote
                  className={`mt-4 flex-1 text-hi ${
                    i === 0
                      ? "text-[clamp(1.25rem,1.1rem+0.6vw,1.6rem)] leading-snug"
                      : "text-[1.125rem] leading-relaxed"
                  }`}
                >
                  <p>{d.texto}</p>
                </blockquote>
                <figcaption className="mt-8 border-t border-line pt-4">
                  <span className="block font-semibold text-hi">{d.autor}</span>
                  {d.contexto ? <span className="block text-mid">{d.contexto}</span> : null}
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
