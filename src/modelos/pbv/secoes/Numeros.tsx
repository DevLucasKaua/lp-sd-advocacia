import type { DadosDe } from "@/conteudo/schema";
import { Contador } from "@/ui/Contador";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";

type Props = { id: string; dados: DadosDe<"numeros"> };

/** Faixa de tinta: números enormes e finos, o rótulo pesado embaixo. */
export function Numeros({ id, dados }: Props) {
  return (
    <section
      id={id}
      data-tinta
      aria-labelledby={`${id}-titulo`}
      className="gutter relative overflow-hidden py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 id={`${id}-titulo`} className="micro tracking-[0.22em] text-low">
            {dados.titulo}
          </h2>
        </Reveal>
        <RevealGroup
          como="dl"
          className={`mt-10 grid gap-y-12 sm:grid-cols-2 ${dados.itens.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
          intervalo={0.1}
        >
          {dados.itens.map((item) => (
            <RevealItem
              key={item.rotulo}
              className="flex flex-col-reverse border-l border-line-2 pl-6 lg:pl-8"
            >
              <dt className="mt-4 max-w-[22ch] text-[1rem] leading-snug font-semibold text-mid uppercase">
                {item.rotulo}
              </dt>
              <dd className="text-[clamp(3.6rem,2.4rem+4vw,6.5rem)] leading-none font-extralight tracking-[-0.04em] text-hi">
                <Contador valor={item.valor} sufixo={item.sufixo} animar={item.animar} />
              </dd>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
