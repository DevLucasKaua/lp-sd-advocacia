import type { DadosDe } from "@/conteudo/schema";
import { Contador } from "@/ui/Contador";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { CabecalhoSecao } from "../ui/CabecalhoSecao";

type Props = { id: string; dados: DadosDe<"numeros"> };

/**
 * A origem não tinha números; aqui saem em cartões brancos centrados, com o
 * traço terracota, o valor pesado em ameixa e o rótulo abaixo.
 */
export function Numeros({ id, dados }: Props) {
  const colunas = dados.itens.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <CabecalhoSecao id={id} rotulo="Em números" titulo={dados.titulo} />
        </Reveal>
        <RevealGroup como="dl" className={`mt-12 grid grid-cols-2 gap-4 sm:gap-5 ${colunas}`}>
          {dados.itens.map((numero) => (
            <RevealItem
              key={numero.rotulo}
              className="flex flex-col-reverse rounded-cartao border border-hi/8 bg-panel px-4 py-8 text-center shadow-[0_2px_10px_rgb(62_42_57/0.05)] sm:px-6"
            >
              <dt className="mt-3 text-small font-semibold text-mid">{numero.rotulo}</dt>
              <dd className="font-display text-numero font-extrabold tracking-[-0.02em] text-hi">
                <span
                  aria-hidden
                  className="mx-auto mb-4 block h-1 w-10 rounded-full bg-(--bm-terracotta)"
                />
                <Contador valor={numero.valor} sufixo={numero.sufixo} animar={numero.animar} />
              </dd>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
