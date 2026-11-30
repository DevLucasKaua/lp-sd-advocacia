import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Mapa } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Palavras } from "../ui/Palavras";

type Props = { id: string; dados: DadosDe<"unidades"> };

/** Endereços em linhas de fio fino, cada um abrindo o mapa. */
export function Unidades({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-canvas py-24 sm:py-32">
      <div className="mx-auto max-w-[1500px]">
        <h2 id={`${id}-titulo`} className="max-w-[20ch] font-display text-h2 text-hi">
          <Palavras texto={dados.titulo} />
        </h2>
        {dados.apoio ? (
          <Reveal>
            <p className="mt-6 max-w-[52ch] text-mid">{dados.apoio}</p>
          </Reveal>
        ) : null}
        <RevealGroup como="ul" className="mt-12 grid border-t border-line md:grid-cols-2">
          {dados.unidades.map((u) => (
            <RevealItem como="li" key={u.endereco} className="border-b border-line">
              <a
                href={urlMapa(u.consultaMapa)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-11 items-start gap-5 py-8 md:pr-8"
              >
                <Mapa className="mt-1.5 size-4 shrink-0 text-low" />
                <span>
                  <span className="block font-display text-[1.4rem] text-hi">
                    {u.cidade}/{u.uf}
                  </span>
                  <span className="mt-2 block text-mid">{u.endereco}</span>
                </span>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
