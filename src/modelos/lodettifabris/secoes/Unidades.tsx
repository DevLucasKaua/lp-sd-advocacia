import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Mapa, SetaDiagonal } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"unidades"> };

/** Título fixo à esquerda; à direita, uma régua por unidade com cidade, endereço e mapa. */
export function Unidades({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 md:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
            {dados.apoio ? <p className="mt-4 max-w-md text-body text-mid">{dados.apoio}</p> : null}
          </div>
        </Reveal>
        <RevealGroup como="ul" className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:mt-0">
          {dados.unidades.map((u) => (
            <RevealItem key={`${u.cidade}-${u.uf}`} como="li" className="border-t border-line py-5">
              <h3 className="micro font-sans text-mid">
                {u.cidade}/{u.uf}
              </h3>
              <address className="mt-2 text-body text-hi not-italic">{u.endereco}</address>
              <a
                href={urlMapa(u.consultaMapa)}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-1 inline-flex min-h-11 items-center gap-2.5 text-body text-hi underline-offset-4 transition-colors duration-200 ease-out hover:underline"
              >
                <Mapa className="size-[18px] shrink-0" />
                <span>Ver no mapa</span>
                <SetaDiagonal className="size-4 shrink-0 text-mid transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
