import { conteudo } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Contador } from "@/ui/Contador";
import { RevealGroup, RevealItem } from "@/ui/Reveal";
import { Letreiro } from "../ui/Letreiro";
import { Palavras } from "../ui/Palavras";

type Props = { id: string; dados: DadosDe<"numeros"> };

/**
 * Números grandes em contagem, separados por fios, abertos por um letreiro
 * das áreas em contorno (decorativo: as áreas vão inteiras para o leitor de
 * tela numa lista escondida).
 */
export function Numeros({ id, dados }: Props) {
  const { areas } = conteudo.escritorio;
  // uma cópia do letreiro precisa ser mais larga que a tela para o laço não abrir vão
  const repeticoes = Math.max(1, Math.ceil(48 / areas.join("").length));
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative overflow-hidden border-t border-line bg-canvas py-24 sm:py-32"
    >
      <Letreiro sobre="o letreiro das áreas" duracao={70}>
        {Array.from({ length: repeticoes }, (_, r) =>
          areas.map((area) => (
            <span
              key={`${r}-${area}`}
              aria-hidden={r > 0 ? true : undefined}
              className={`${r > 0 ? "motion-reduce:hidden " : ""}mf-display mf-enfase flex items-center gap-[0.35em] pt-[0.08em] pr-[0.35em] pb-[0.2em] text-[clamp(4rem,2rem+8vw,10rem)] whitespace-nowrap motion-reduce:text-[clamp(2.4rem,1.4rem+4vw,6rem)] motion-reduce:whitespace-normal`}
            >
              {area}
              <span aria-hidden className="inline-block size-[0.14em] rotate-45 bg-accent" />
            </span>
          )),
        )}
      </Letreiro>

      <div className="gutter mx-auto mt-16 max-w-[1680px] sm:mt-24">
        <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
          <span aria-hidden />
          <h2 id={`${id}-titulo`} className="mf-titulo text-[clamp(2rem,1rem+3.4vw,4.5rem)]">
            <Palavras texto={dados.titulo} />
          </h2>
        </div>

        <RevealGroup
          como="dl"
          className={`mt-14 grid grid-cols-2 border-t border-line lg:mt-20 ${
            dados.itens.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
          }`}
          intervalo={0.1}
        >
          {dados.itens.map((item, i) => (
            <RevealItem
              key={item.rotulo}
              className={`flex flex-col-reverse justify-end gap-3 border-b border-line py-8 pr-4 lg:border-b-0 lg:py-12 ${
                i % 2 === 1 ? "border-l pl-4 sm:pl-8" : ""
              } ${i > 0 ? "lg:border-l lg:pl-8" : ""}`}
            >
              <dt className="mf-tecnico text-low">{item.rotulo}</dt>
              <dd
                className={`mf-display text-hi tabular-nums ${
                  // a serifa tem algarismos largos: com quatro colunas, "1400+" invadia a vizinha
                  dados.itens.length === 3
                    ? "text-[clamp(3.6rem,1.6rem+7vw,9.5rem)]"
                    : "text-[clamp(3.2rem,1.4rem+5.2vw,7.5rem)]"
                }`}
              >
                <Contador valor={item.valor} animar={item.animar} />
                {item.sufixo ? <span className="mf-enfase">{item.sufixo}</span> : null}
              </dd>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
