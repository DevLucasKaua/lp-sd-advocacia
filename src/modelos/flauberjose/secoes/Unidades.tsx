import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Mapa } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Cartao } from "../ui/Cartao";
import { LinkAcento } from "../ui/LinkAcento";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"unidades"> };

/** Um cartão claro por cidade sobre o carbon, com pino, endereço e link do mapa. */
export function Unidades({ id, dados }: Props) {
  const n = dados.unidades.length;
  const colunas = n <= 2 ? "" : n === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter bg-carbon py-14 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <TituloSecao id={id}>{dados.titulo}</TituloSecao>
          {dados.apoio ? <p className="mt-4 max-w-2xl text-mid">{dados.apoio}</p> : null}
        </Reveal>
        <RevealGroup
          como="ul"
          className={`mt-10 grid gap-6 md:mt-14 md:grid-cols-2 md:gap-8 ${colunas}`}
        >
          {dados.unidades.map((u) => (
            <RevealItem key={`${u.cidade}-${u.uf}`} como="li">
              <Cartao como="article" tom="claro" className="flex h-full flex-col">
                <Mapa className="size-6 text-(--color-acento-texto)" />
                <h3 className="mt-4 font-display text-h3 font-semibold text-hi">
                  {u.cidade}/{u.uf}
                </h3>
                <address className="mt-2 grow text-small text-mid not-italic">{u.endereco}</address>
                <LinkAcento href={urlMapa(u.consultaMapa)} className="mt-5">
                  Ver no mapa
                </LinkAcento>
              </Cartao>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
