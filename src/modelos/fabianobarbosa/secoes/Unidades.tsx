import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Mapa } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"unidades"> };

/** A origem era só online; as unidades entram nos cartões de credencial, com o pino no lugar do selo. */
export function Unidades({ id, dados }: Props) {
  return (
    <Secao id={id}>
      <Reveal>
        <Titulo id={id} apoio={dados.apoio} className="max-w-2xl">
          {dados.titulo}
        </Titulo>
      </Reveal>
      <RevealGroup
        como="ul"
        className="mt-10 grid gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4"
        intervalo={0.07}
      >
        {dados.unidades.map((u) => (
          <RevealItem
            key={`${u.cidade}-${u.uf}`}
            como="li"
            className="flex gap-3.5 rounded-xl border border-line bg-hi/2 px-4.5 py-4"
          >
            <Mapa className="mt-0.5 size-5 shrink-0 text-hi" />
            <article>
              <h3 className="font-sans text-small font-medium text-hi">
                {u.cidade}/{u.uf}
              </h3>
              <address className="mt-1 text-small font-light text-low not-italic">
                {u.endereco}
              </address>
              <a
                href={urlMapa(u.consultaMapa)}
                target="_blank"
                rel="noopener noreferrer"
                className="link-regua mt-1 inline-flex min-h-11 items-center text-small text-hi transition-colors duration-300 ease-dvsy"
                style={{ "--regua-offset": "0.6rem" } as React.CSSProperties}
              >
                Ver no mapa
              </a>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </Secao>
  );
}
