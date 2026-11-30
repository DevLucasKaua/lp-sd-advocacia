import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Mapa, SetaDiagonal } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"unidades"> };

/** Pino, cidade e endereço em colunas abertas por fio, com o link do mapa. */
export function Unidades({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="py-14 md:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
          {dados.apoio ? (
            <p className="mt-5 max-w-[62ch] text-lead text-mid">{dados.apoio}</p>
          ) : null}
        </Reveal>
        <RevealGroup
          como="ul"
          className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 md:mt-14 xl:grid-cols-4"
        >
          {dados.unidades.map((u) => (
            <RevealItem
              key={`${u.cidade}-${u.uf}`}
              como="li"
              className="border-t border-hi/15 pt-6"
            >
              <article className="flex gap-4">
                <Mapa className="mt-1 size-5 shrink-0 text-low" />
                <div>
                  <h3 className="font-display text-h3 font-semibold text-hi">
                    {u.cidade}/{u.uf}
                  </h3>
                  <address className="mt-2 text-mid not-italic">{u.endereco}</address>
                  <a
                    href={urlMapa(u.consultaMapa)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="micro mt-3 inline-flex min-h-11 items-center gap-2 text-hi transition-opacity duration-300 ease-dvsy hover:opacity-70"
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
