import type { DadosDe } from "@/conteudo/schema";
import { Contador } from "@/ui/Contador";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"numeros"> };

/** Painel cinza com os números em serifa grande e o rótulo pequeno abaixo. */
export function Numeros({ id, dados }: Props) {
  const colunas = dados.itens.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <Secao id={id}>
      <div className="nd-painel bg-carbon">
        <Reveal>
          <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
        </Reveal>
        <RevealGroup
          como="dl"
          className={`mt-10 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-10 ${colunas}`}
        >
          {dados.itens.map((numero) => (
            <RevealItem key={numero.rotulo} className="flex flex-col-reverse">
              <dt className="mt-3 max-w-[22ch] text-small font-medium text-mid">{numero.rotulo}</dt>
              <dd className="font-display text-numero text-hi">
                <Contador valor={numero.valor} sufixo={numero.sufixo} animar={numero.animar} />
              </dd>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Secao>
  );
}
