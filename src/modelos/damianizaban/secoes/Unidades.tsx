import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Mapa, SetaDiagonal } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"unidades"> };

/** Cidade em Bodoni, endereço e link para o mapa em caixa alta, em fileira aberta por um fio. */
export function Unidades({ id, dados }: Props) {
  const colunas = dados.unidades.length <= 2 ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-4";
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="bg-canvas py-14 md:py-20 lg:py-28">
      <div className="gutter mx-auto max-w-6xl">
        <Reveal>
          <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
          {dados.apoio ? <p className="mt-5 max-w-2xl text-mid">{dados.apoio}</p> : null}
        </Reveal>

        <RevealGroup
          como="ul"
          className={`mt-10 grid gap-x-10 gap-y-10 border-t border-hi/15 pt-10 md:mt-14 ${colunas}`}
        >
          {dados.unidades.map((u) => (
            <RevealItem key={`${u.cidade}-${u.uf}`} como="li">
              <article className="flex gap-4">
                <Mapa className="mt-1 size-5 shrink-0 text-hi" />
                <div>
                  <h3 className="font-display text-h3 font-semibold text-hi">
                    {u.cidade}/{u.uf}
                  </h3>
                  <address className="mt-2 text-mid not-italic">{u.endereco}</address>
                  <a
                    href={urlMapa(u.consultaMapa)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-regua caps mt-2 inline-flex min-h-11 items-center gap-2 text-sm tracking-[0.05em] text-hi transition-colors duration-200"
                    style={{ "--regua-offset": "0.5rem" } as React.CSSProperties}
                  >
                    Ver no mapa
                    <SetaDiagonal className="size-4" />
                  </a>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
