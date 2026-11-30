import type { DadosDe } from "@/conteudo/schema";
import { Contador } from "@/ui/Contador";
import { RevealGroup, RevealItem } from "@/ui/Reveal";

type Props = { id: string; dados: DadosDe<"numeros"> };

/**
 * A origem não tinha faixa de números; esta segue os selos de confiança do
 * hero: valor grande em serifa prata, rótulo em caixa alta abaixo, régua em
 * cima e embaixo.
 */
export function Numeros({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-14 sm:py-16">
      <h2 id={`${id}-titulo`} className="sr-only">
        {dados.titulo}
      </h2>
      <RevealGroup
        como="dl"
        className={`mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 border-y border-line py-12 ${
          dados.itens.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
        }`}
      >
        {dados.itens.map((numero) => (
          <RevealItem key={numero.rotulo}>
            <dd className="fb-prata font-display text-numero">
              <Contador valor={numero.valor} sufixo={numero.sufixo} animar={numero.animar} />
            </dd>
            <dt className="micro mt-3 text-low">{numero.rotulo}</dt>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
