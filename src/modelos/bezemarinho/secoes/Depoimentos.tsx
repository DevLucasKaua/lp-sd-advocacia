import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { CabecalhoSecao } from "../ui/CabecalhoSecao";
import { Carrossel } from "../ui/Carrossel";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/**
 * Faixa escura com o carrossel de relatos da origem. Sem estrelas, nota ou
 * total: o Provimento 205/2021 da OAB trata avaliação exposta como
 * mercantilização.
 */
export function Depoimentos({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter bg-(--bm-plum-dark) py-16 text-(--bm-luz) sm:py-20"
    >
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <CabecalhoSecao id={id} rotulo="Relatos de clientes" titulo={dados.titulo} escuro />
        </Reveal>
        <Reveal atraso={0.1} className="mt-12">
          <Carrossel itens={dados.itens} />
        </Reveal>
      </div>
    </section>
  );
}
