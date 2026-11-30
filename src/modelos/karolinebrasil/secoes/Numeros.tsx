import type { DadosDe } from "@/conteudo/schema";
import { Contador } from "@/ui/Contador";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Etiqueta } from "../ui/Etiqueta";
import { rotuloDaSecao } from "../ui/rotulo";

type Props = { id: string; dados: DadosDe<"numeros"> };

/** Faixa de números em cartões creme, numeral em Prata na cor de apoio. */
export function Numeros({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="bg-canvas py-20">
      <Reveal className="gutter text-center">
        <Etiqueta>{rotuloDaSecao(id, "Em números")}</Etiqueta>
        <h2 id={`${id}-titulo`} className="mx-auto mt-7 max-w-[24ch] text-h2 text-hi">
          {dados.titulo}
        </h2>
      </Reveal>
      <RevealGroup
        como="dl"
        className="gutter mx-auto mt-12 grid max-w-[1180px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {dados.itens.map((item) => (
          <RevealItem
            key={item.rotulo}
            className="flex flex-col-reverse items-center rounded-lg border border-line/70 bg-panel px-6 py-9 text-center"
          >
            <dt className="mt-3 text-small font-semibold tracking-[0.08em] text-mid uppercase">
              {item.rotulo}
            </dt>
            <dd className="font-display text-numero text-(--kb-destaque)">
              <Contador valor={item.valor} sufixo={item.sufixo} animar={item.animar} />
            </dd>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
