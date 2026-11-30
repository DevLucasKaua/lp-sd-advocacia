import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Cartao } from "../ui/Cartao";
import { LinkAcento } from "../ui/LinkAcento";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"frentes"> };

/** Cartões numerados sobre o carbon, com o fio vermelho no topo e um mini CTA cada. */
export function Frentes({ id, dados }: Props) {
  const n = dados.itens.length;
  const colunas = n === 4 ? "" : "lg:grid-cols-3";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter bg-carbon py-14 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <TituloSecao id={id}>{dados.titulo}</TituloSecao>
        </Reveal>

        <RevealGroup
          como="ul"
          className={`mt-10 grid gap-6 md:mt-14 md:grid-cols-2 md:gap-8 ${colunas}`}
        >
          {dados.itens.map((item, i) => (
            <RevealItem key={item.rotulo} como="li">
              <Cartao como="article" tom="claro" className="flex h-full flex-col">
                <div className="h-[3px] w-12 bg-(--color-acento-vivo)" />
                <span
                  aria-hidden
                  className="mt-5 font-display text-[2rem] leading-none italic text-(--color-acento-texto)"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-h3 font-semibold text-hi">{item.rotulo}</h3>
                <p className="mt-3 grow text-small text-mid">{item.descricao}</p>
                <LinkAcento href={linkDoCta(item.cta)} className="mt-6">
                  {item.cta.rotulo}
                </LinkAcento>
              </Cartao>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
