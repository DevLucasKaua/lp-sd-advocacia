import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Cartao } from "../ui/Cartao";
import { LinkAcento } from "../ui/LinkAcento";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

/** Banda de tinta com cartões escuros; o numeral em itálico abre cada um. */
export function Diferenciais({ id, dados }: Props) {
  const n = dados.itens.length;
  const colunas = n === 3 ? "lg:grid-cols-3" : n === 4 ? "xl:grid-cols-4" : "";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-tom="tinta"
      className="gutter bg-(--color-tinta) py-14 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <TituloSecao id={id} tom="tinta">
            {dados.titulo}
          </TituloSecao>
        </Reveal>

        <RevealGroup
          como="ul"
          className={`mt-10 grid gap-6 md:mt-14 md:grid-cols-2 md:gap-8 ${colunas}`}
        >
          {dados.itens.map((item, i) => (
            <RevealItem key={item.rotulo} como="li">
              <Cartao como="article" tom="tinta" className="flex h-full flex-col">
                <span
                  aria-hidden
                  className="font-display text-[1.75rem] leading-none italic text-(--color-tinta-mid)"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-h3 font-semibold text-(--color-tinta-hi)">
                  {item.rotulo}
                </h3>
                <p className="mt-2 grow text-small text-(--color-tinta-mid)">{item.descricao}</p>
                <LinkAcento href={linkDoCta(item.cta)} tom="tinta" className="mt-6">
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
