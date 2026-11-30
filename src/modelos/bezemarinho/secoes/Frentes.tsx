import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { CabecalhoSecao } from "../ui/CabecalhoSecao";
import { IconeFrente, SetaLink } from "../ui/Icones";

type Props = { id: string; dados: DadosDe<"frentes"> };

/**
 * Grade de cartões brancos sobre o marfim mais escuro (service-card da
 * origem): ícone em caixa terracota, título, descrição e, no rodapé
 * tracejado, o link de WhatsApp da frente.
 */
export function Frentes({ id, dados }: Props) {
  const n = dados.itens.length;
  const colunas = n === 4 ? "lg:grid-cols-2 xl:grid-cols-4" : "lg:grid-cols-3";
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-carbon py-16 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <CabecalhoSecao id={id} rotulo="Áreas de atuação" titulo={dados.titulo} />
        </Reveal>
        <RevealGroup como="ul" className={`mt-12 grid gap-5 sm:grid-cols-2 ${colunas}`}>
          {dados.itens.map((item, indice) => (
            <RevealItem key={item.rotulo} como="li">
              <article className="group flex h-full flex-col rounded-cartao border border-hi/8 bg-panel p-7 shadow-[0_2px_10px_rgb(62_42_57/0.05)] transition-[transform,box-shadow,border-color] duration-300 ease-dvsy hover:-translate-y-1 hover:border-(--bm-terracotta) hover:shadow-[0_20px_48px_rgb(62_42_57/0.12)]">
                <span
                  aria-hidden
                  className="grid size-13 place-items-center rounded-cartao border border-(--bm-terracotta)/25 bg-(--bm-terracotta)/12 text-(--bm-terracotta-texto) transition-[background-color,color,transform] duration-300 ease-dvsy group-hover:scale-105 group-hover:bg-(--bm-plum) group-hover:text-(--bm-champagne)"
                >
                  <IconeFrente indice={indice} className="size-6.5" />
                </span>
                <h3 className="mt-5 text-h3 text-hi">{item.rotulo}</h3>
                <p className="mt-3 grow text-small text-mid">{item.descricao}</p>
                <p className="mt-5 border-t border-dashed border-hi/12 pt-3">
                  <a
                    href={linkDoCta(item.cta)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-small font-bold text-hi transition-colors duration-300 ease-dvsy hover:text-(--bm-terracotta-texto)"
                  >
                    {item.cta.rotulo}
                    <SetaLink className="size-4" />
                  </a>
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
