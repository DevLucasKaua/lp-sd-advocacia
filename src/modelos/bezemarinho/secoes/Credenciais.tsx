import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { CabecalhoSecao } from "../ui/CabecalhoSecao";
import { Coracao, Escudo, Monitor, Premio } from "../ui/Icones";

type Props = { id: string; dados: DadosDe<"credenciais"> };

const ICONES = [Escudo, Premio, Coracao, Monitor];

/**
 * Os selos de credibilidade da faixa escura da origem (trust-card): cartões
 * de superfície ameixa com ícone champanhe, rótulo e detalhe.
 */
export function Credenciais({ id, dados }: Props) {
  const n = dados.itens.length;
  const colunas =
    n <= 4 ? "sm:grid-cols-4" : n === 6 ? "sm:grid-cols-3" : "sm:grid-cols-3 lg:grid-cols-4";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter bg-(--bm-plum-dark) py-16 text-(--bm-luz) sm:py-20"
    >
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <CabecalhoSecao id={id} rotulo="Registro e formação" titulo={dados.titulo} escuro />
        </Reveal>
        <RevealGroup
          como="ul"
          className={`mx-auto mt-12 grid max-w-[880px] grid-cols-2 gap-4 ${colunas}`}
        >
          {dados.itens.map((item, indice) => {
            const Icone = ICONES[indice % ICONES.length];
            return (
              <RevealItem key={item.rotulo} como="li">
                <article className="flex h-full flex-col items-center gap-1.5 rounded-cartao border border-(--bm-champagne)/15 bg-(--bm-surface) px-4 py-6 text-center transition-[border-color,transform] duration-300 ease-dvsy hover:-translate-y-0.5 hover:border-(--bm-champagne)/40">
                  <Icone className="mb-1.5 size-6 text-(--bm-champagne)" />
                  <h3 className="text-small font-extrabold text-(--bm-luz)">{item.rotulo}</h3>
                  {item.detalhe ? (
                    <p className="text-small text-(--bm-luz-mid)">{item.detalhe}</p>
                  ) : null}
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
