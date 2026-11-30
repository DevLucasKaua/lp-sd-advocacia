import type { DadosDe } from "@/conteudo/schema";
import { Contador } from "@/ui/Contador";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"numeros"> };

/** Banda curta de tinta: valor grande em Petrona e rótulo em caixa alta abaixo. */
export function Numeros({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-tom="tinta"
      className="gutter bg-(--color-tinta) py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <TituloSecao id={id} tom="tinta">
            {dados.titulo}
          </TituloSecao>
        </Reveal>
        <RevealGroup
          como="dl"
          className={`mt-10 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-(--color-tinta-linha) pt-10 md:mt-12 ${
            dados.itens.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
          }`}
        >
          {dados.itens.map((numero) => (
            <RevealItem key={numero.rotulo} className="flex flex-col-reverse">
              <dt className="mt-3 text-[13px] tracking-[0.14em] text-(--color-tinta-mid) uppercase">
                {numero.rotulo}
              </dt>
              <dd className="font-display text-numero font-medium text-(--color-tinta-hi)">
                <Contador valor={numero.valor} sufixo={numero.sufixo} animar={numero.animar} />
              </dd>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
