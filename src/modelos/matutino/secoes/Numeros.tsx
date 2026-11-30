import type { DadosDe } from "@/conteudo/schema";
import { Contador } from "@/ui/Contador";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";

type Props = { id: string; dados: DadosDe<"numeros"> };

/** Números em prata, em colunas de fio fino. */
export function Numeros({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <h2 id={`${id}-titulo`} className="micro text-low">
            {dados.titulo}
          </h2>
        </Reveal>
        <RevealGroup
          como="dl"
          className="mt-10 grid grid-cols-2 border-t border-line lg:grid-cols-4 lg:divide-x lg:divide-line"
        >
          {dados.itens.map((item) => (
            <RevealItem
              key={item.rotulo}
              className="flex flex-col-reverse gap-3 py-8 lg:px-8 lg:first:pl-0"
            >
              <dt className="text-small text-mid">{item.rotulo}</dt>
              <dd className="mt-prata font-display text-numero">
                <Contador valor={item.valor} sufixo={item.sufixo} animar={item.animar} />
              </dd>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
