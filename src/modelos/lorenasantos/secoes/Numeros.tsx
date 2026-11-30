import type { DadosDe } from "@/conteudo/schema";
import { Contador } from "@/ui/Contador";
import { RevealGroup, RevealItem } from "@/ui/Reveal";

type Props = { id: string; dados: DadosDe<"numeros"> };

/**
 * Índice de números no creme: cada valor em Bodoni pesada abre uma coluna
 * separada por fio, com o rótulo em caixa alta condensada abaixo. Sem
 * equivalente na origem; segue o índice editorial da seção Sobre.
 */
export function Numeros({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="py-14 md:py-20 lg:py-24">
      <h2 id={`${id}-titulo`} className="sr-only">
        {dados.titulo}
      </h2>
      <RevealGroup
        como="dl"
        className={`mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-10 px-6 md:px-10 ${
          dados.itens.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
        }`}
      >
        {dados.itens.map((numero) => (
          <RevealItem
            key={numero.rotulo}
            className="flex flex-col-reverse gap-3 border-t border-hi/40 pt-5"
          >
            <dt className="ls-caps text-[0.9375rem] text-low">{numero.rotulo}</dt>
            <dd className="font-display text-numero font-bold text-hi">
              <Contador valor={numero.valor} sufixo={numero.sufixo} animar={numero.animar} />
            </dd>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
