import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"unidades"> };

/** Endereços em régua fina, cada um com link para o mapa. */
export function Unidades({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-canvas py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px]">
        <Titulo id={`${id}-titulo`} titulo={dados.titulo} classeTitulo="max-w-[16ch]" />
        {dados.apoio ? <p className="mt-6 max-w-[52ch] text-lead text-mid">{dados.apoio}</p> : null}
        <RevealGroup como="ul" className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {dados.unidades.map((u) => (
            <RevealItem
              key={u.endereco}
              como="li"
              className="rounded-cartao border border-line bg-panel p-7"
            >
              <h3 className="font-display text-h3 text-hi">
                {u.cidade}/{u.uf}
              </h3>
              <p className="mt-3 text-mid">{u.endereco}</p>
              <a
                href={urlMapa(u.consultaMapa)}
                target="_blank"
                rel="noopener noreferrer"
                className="link-regua mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-hi"
              >
                Ver no mapa <span aria-hidden>→</span>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
