import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { CabecaSecao } from "../ui/CabecaSecao";
import { Marco } from "../ui/Marco";
import { Seta } from "../ui/Seta";

type Props = { id: string; dados: DadosDe<"unidades"> };

/** Unidades em tabela de endereços: marco, cidade/UF em mono, endereço e o link do mapa. */
export function Unidades({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-20 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <CabecaSecao id={id} titulo={dados.titulo} reserva="Unidades" introducao={dados.apoio} />
        <RevealGroup
          como="ul"
          className="mt-12 border-b border-line md:mt-16 lg:ml-[calc((100%+2rem)/12*4)]"
        >
          {dados.unidades.map((u, i) => (
            <RevealItem
              key={`${u.cidade}-${u.uf}-${i}`}
              como="li"
              className="grid gap-x-6 gap-y-2 border-t border-line py-5 md:grid-cols-[1fr_1.4fr_auto] md:items-baseline"
            >
              <h3 className="cn-mono flex items-center gap-2.5 text-hi">
                <Marco cheio className="cn-apoio size-3" />
                {u.cidade}/{u.uf}
              </h3>
              <address className="text-body text-mid not-italic">{u.endereco}</address>
              <a
                href={urlMapa(u.consultaMapa)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-3 self-start text-[1rem] font-medium text-hi underline decoration-line-2 underline-offset-[0.3em] transition-[text-decoration-color] duration-300 ease-dvsy hover:decoration-current"
              >
                Ver no mapa
                <Seta className="cn-seta size-4 shrink-0" />
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
