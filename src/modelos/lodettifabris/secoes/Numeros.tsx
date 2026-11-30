import type { DadosDe } from "@/conteudo/schema";
import { Contador } from "@/ui/Contador";
import { RevealGroup, RevealItem } from "@/ui/Reveal";

type Props = { id: string; dados: DadosDe<"numeros"> };

/** Faixa de números centrados: valor grande em serifa e rótulo em caixa alta. */
export function Numeros({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter border-t border-line py-16 md:py-20"
    >
      <h2 id={`${id}-titulo`} className="sr-only">
        {dados.titulo}
      </h2>
      <RevealGroup
        como="dl"
        className={`mx-auto grid max-w-5xl grid-cols-2 gap-x-6 gap-y-10 ${
          dados.itens.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4"
        }`}
        intervalo={0.15}
      >
        {dados.itens.map((numero) => (
          <RevealItem key={numero.rotulo} className="flex flex-col-reverse text-center">
            <dt className="micro mx-auto mt-3 max-w-[180px] text-mid">{numero.rotulo}</dt>
            <dd className="font-display text-numero tracking-[-0.02em] text-hi">
              <Contador valor={numero.valor} sufixo={numero.sufixo} animar={numero.animar} />
            </dd>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
