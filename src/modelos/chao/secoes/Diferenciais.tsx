import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Cabeca } from "../ui/Cabeca";
import { Lote } from "../ui/Lote";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { Seta } from "../ui/Seta";
import { classeLink, miolo } from "../ui/estilos";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

const COLUNAS: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-2 xl:grid-cols-4",
};

/**
 * Como o escritório conduz: uma faixa inteira de grafite (um lote que
 * atravessa a página), com os diferenciais em colunas separadas por fios,
 * cada um com o próprio próximo passo.
 */
export function Diferenciais({ id, dados }: Props) {
  return (
    <Lote
      cor="grafite"
      como="section"
      id={id}
      rotulo={`${id}-titulo`}
      sulco={0}
      className="gutter py-20 md:py-28 lg:py-32"
    >
      <div className={miolo}>
        <Cabeca
          id={id}
          titulo={dados.titulo}
          eyebrow={dados.eyebrow}
          enfase={dados.enfase}
          introducao={dados.introducao}
        />
        <RevealGroup
          como="ul"
          className={`mt-14 grid gap-x-10 gap-y-12 md:mt-20 ${COLUNAS[dados.itens.length] ?? "md:grid-cols-3"}`}
        >
          {dados.itens.map((item) => (
            <RevealItem
              key={item.rotulo}
              como="li"
              className="flex flex-col border-t border-line-2 pt-6"
            >
              <h3 className="text-h3 text-hi">{item.rotulo}</h3>
              <p className="mt-4 flex-1 text-body text-mid">{item.descricao}</p>
              <a
                href={linkDoCta(item.cta)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${classeLink} mt-6 self-start`}
              >
                {item.cta.rotulo}
                <Seta className="size-4 shrink-0" />
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Lote>
  );
}
