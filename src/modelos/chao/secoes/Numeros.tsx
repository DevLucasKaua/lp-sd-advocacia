import type { DadosDe } from "@/conteudo/schema";
import { Cabeca } from "../ui/Cabeca";
import type { NomeLote } from "../ui/lotes";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { classeSecao, estrada, miolo } from "../ui/estilos";

type Props = { id: string; dados: DadosDe<"numeros"> };

const CORES: NomeLote[] = ["cerrado", "palha", "terra", "grafite"];
const COLUNAS: Record<number, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

/**
 * Números em lotes estreitos, um por cor: o valor grande em Fraunces no
 * alto, em contagem curta ao entrar na tela (ui/useAbertura), e o rótulo no pé.
 */
export function Numeros({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={classeSecao}>
      <div className={miolo}>
        <Cabeca id={id} titulo={dados.titulo} />
        <RevealGroup
          como="dl"
          className={`mt-12 grid grid-cols-2 md:mt-16 ${COLUNAS[dados.itens.length] ?? "lg:grid-cols-4"} ${estrada}`}
        >
          {dados.itens.map((item, i) => (
            <RevealItem
              key={item.rotulo}
              className={`ch-lote ch-lote-${CORES[i % CORES.length]} flex flex-col justify-between gap-10 p-5 sm:p-7 lg:min-h-[17rem] lg:p-8`}
            >
              <dt className="order-2 max-w-[22ch] text-[1.0625rem] leading-snug font-medium text-mid">
                {item.rotulo}
              </dt>
              <dd className="order-1 font-display text-numero font-semibold tracking-[-0.03em] text-hi [font-variation-settings:'SOFT'_70]">
                <span
                  className="ch-num"
                  data-conta={item.animar && Number(item.valor) > 0 ? item.valor : undefined}
                >
                  {item.valor}
                </span>
                {item.sufixo}
              </dd>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
