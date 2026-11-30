import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { SetaDiagonal } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

/**
 * Cartões numerados no creme, dois por linha: o mesmo cartão de borda fina
 * das frentes, sem foto, com número em caixa alta condensada e o CTA como
 * link com seta. Sem equivalente na origem.
 */
export function Diferenciais({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="py-14 md:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
        </Reveal>
        <RevealGroup
          como="ul"
          className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2 md:gap-8"
          intervalo={0.1}
        >
          {dados.itens.map((item, indice) => (
            <RevealItem key={item.rotulo} como="li">
              <article className="group flex h-full flex-col rounded-cartao border border-hi/15 p-6 transition-[transform,border-color,background-color] duration-300 ease-dvsy hover:border-hi/40 hover:bg-hi/5 motion-safe:hover:-translate-y-1.5 md:p-8">
                <span className="ls-caps text-3xl font-semibold text-(--ls-sand) transition-colors duration-300 ease-dvsy group-hover:text-hi">
                  {String(indice + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-h3 font-semibold text-hi">{item.rotulo}</h3>
                <p className="mt-3 grow text-mid">{item.descricao}</p>
                <a
                  href={linkDoCta(item.cta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="micro mt-5 inline-flex min-h-11 items-center gap-2 self-start text-hi transition-opacity duration-300 ease-dvsy hover:opacity-70"
                >
                  {item.cta.rotulo}
                  <SetaDiagonal className="size-4 transition-transform duration-300 ease-dvsy motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                </a>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
