import type { DadosDe } from "@/conteudo/schema";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { CabecaSecao } from "../ui/CabecaSecao";

type Props = { id: string; dados: DadosDe<"numeros"> };

/**
 * Números em tabela editorial: uma linha por dado, índice em mono, rótulo
 * em sans e o valor grande alinhado à direita em algarismos tabulares, com
 * régua de 1px entre as linhas. Lê como a tabela de áreas de uma prancha.
 * Sem contagem animada: o número de uma tabela técnica é dado, não efeito
 * (e o Contador do @/ui traria o framer-motion de volta ao bundle).
 */
export function Numeros({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-carbon py-20 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <CabecaSecao id={id} titulo={dados.titulo} reserva="Em números" />
        <RevealGroup
          como="dl"
          className="mt-12 border-b border-line md:mt-16 lg:ml-[calc((100%+2rem)/12*4)]"
          intervalo={0.1}
        >
          {dados.itens.map((item) => (
            <RevealItem
              key={item.rotulo}
              className="grid items-baseline gap-x-6 gap-y-2 border-t border-line py-6 sm:grid-cols-[1fr_auto] md:py-8"
            >
              <dt className="text-lead text-mid">{item.rotulo}</dt>
              <dd className="tr-num text-numero font-medium tracking-[-0.045em] text-hi sm:text-right">
                {item.valor}
                {item.sufixo}
              </dd>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
