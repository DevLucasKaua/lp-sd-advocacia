import type { DadosDe } from "@/conteudo/schema";
import { CabecaSecao } from "../ui/CabecaSecao";
import { Escala } from "../ui/Escala";
import { RevealGroup, RevealItem } from "../ui/Revela";

type Props = { id: string; dados: DadosDe<"numeros"> };

const COLUNAS: Record<number, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

/**
 * Números como escalas gráficas: o valor grande em algarismos tabulares, a
 * barra de trechos alternados (0 a 1 a 2 km de uma carta) que abre da
 * esquerda ao entrar na tela, e o rótulo embaixo. Sem contagem animada:
 * número de medição é dado, não efeito.
 */
export function Numeros({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-carbon py-20 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <CabecaSecao id={id} titulo={dados.titulo} reserva="Em números" />
        <RevealGroup
          como="dl"
          className={`mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 sm:gap-y-14 md:mt-20 ${
            COLUNAS[dados.itens.length] ?? "lg:grid-cols-4"
          }`}
        >
          {dados.itens.map((item, i) => (
            <RevealItem key={item.rotulo} className="flex flex-col">
              <dt className="order-3 mt-3 text-body text-mid sm:mt-4 sm:text-lead">
                {item.rotulo}
              </dt>
              <dd className="cn-num order-1 text-[clamp(2.125rem,1.5rem+2.8vw,4.5rem)] leading-none font-medium tracking-[-0.045em] text-hi [font-family:var(--font-display)]">
                {Number(item.valor).toLocaleString("pt-BR")}
                {item.sufixo ? (
                  <span className="cn-apoio text-[0.62em]">
                    {/^[a-z]/i.test(item.sufixo) ? "\u2009" : ""}
                    {item.sufixo}
                  </span>
                ) : null}
              </dd>
              <span aria-hidden className="order-2 mt-4 block w-full max-w-56 text-hi sm:mt-5">
                <Escala trechos={3 + (i % 3)} />
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
