import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Mapa } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { TituloSecao } from "@/ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"unidades"> };

/** Pino, cidade e endereço, sem cartão, com um fio abrindo a fileira. */
export function Unidades({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
          {dados.apoio ? (
            <p className="mt-5 max-w-[62ch] text-lead text-mid">{dados.apoio}</p>
          ) : null}
        </Reveal>
        <RevealGroup
          como="ul"
          className="mt-12 grid gap-x-10 gap-y-10 border-t border-line pt-10 sm:grid-cols-2 xl:grid-cols-4"
        >
          {dados.unidades.map((u) => (
            <RevealItem key={`${u.cidade}-${u.uf}`} como="li">
              <article className="flex gap-4">
                <Mapa className="mt-0.5 size-5 shrink-0 text-mid" />
                <div>
                  <h3 className="micro text-hi">
                    {u.cidade}/{u.uf}
                  </h3>
                  <address className="mt-3 text-small text-mid not-italic">{u.endereco}</address>
                  <a
                    href={urlMapa(u.consultaMapa)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-regua mt-1 inline-flex min-h-11 items-center text-small text-hi"
                    style={{ "--regua-offset": "0.6rem" } as React.CSSProperties}
                  >
                    Ver no mapa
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
