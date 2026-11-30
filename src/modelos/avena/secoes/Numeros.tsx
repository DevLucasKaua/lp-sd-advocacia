import type { DadosDe } from "@/conteudo/schema";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"numeros"> };

/** Números grandes em serifa sobre musgo, contando uma vez (ui/useVigia). */
export function Numeros({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-tom="musgo"
      className="grao gutter relative bg-canvas py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <Titulo id={`${id}-titulo`} titulo={dados.titulo} classeTitulo="max-w-[18ch]" />
        <RevealGroup
          como="dl"
          className="mt-14 grid gap-px overflow-hidden rounded-cartao border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
        >
          {dados.itens.map((item) => (
            <RevealItem key={item.rotulo} className="flex flex-col-reverse bg-canvas p-7">
              <dt className="mt-3 text-mid">{item.rotulo}</dt>
              <dd className="font-display text-numero text-hi">
                <span data-conta={item.animar && Number(item.valor) > 0 ? item.valor : undefined}>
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
