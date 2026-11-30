import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { Conversa } from "../ui/Conversa";
import { Deslize } from "../ui/Deslize";
import { Listras } from "../ui/Listras";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/**
 * Os relatos em balões de conversa, todos visíveis de uma vez em duas
 * colunas que andam em sentidos opostos com a rolagem (a da esquerda sobe, a
 * da direita desce; no celular, uma coluna parada), dentro de um painel
 * escuro, com o título preso à esquerda. A coluna da esquerda fala em
 * painel, a da direita no acento.
 */
export function Depoimentos({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "Relatos");
  const colunas = [
    dados.itens.filter((_, i) => i % 2 === 0),
    dados.itens.filter((_, i) => i % 2 === 1),
  ];
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Rotulo numero={numero}>{rotulo}</Rotulo>
          </Reveal>
          <h2 id={`${id}-titulo`} className="mt-7 max-w-[16ch] font-display text-h2 text-hi">
            <Palavras texto={dados.titulo} />
          </h2>
        </div>

        <div className="mt-grao relative isolate overflow-hidden rounded-[2rem] border border-line bg-carbon px-5 py-10 sm:px-10 sm:py-20">
          <Listras className="absolute -top-10 -right-10 -z-10 h-[120%] w-auto text-hi/[0.04]" />
          <div className="relative z-10 grid gap-5 sm:grid-cols-2 sm:items-start">
            {colunas.map((coluna, i) => (
              <Deslize key={i} distancia={i === 0 ? 48 : -48} apartirDe="(min-width: 640px)">
                <Conversa mensagens={coluna} lado={i === 0 ? "esquerda" : "direita"} />
              </Deslize>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
