import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { SetaDiagonal } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Duotone } from "../ui/Duotone";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"frentes"> };

/**
 * Faixa escura com um cartão em paisagem por frente: foto duotone à
 * esquerda, número, título e texto à direita, num contêiner mais largo que
 * o da página. Cada cartão usa uma foto de apoio diferente (a fábrica gera uma por
 * cartão); faltando foto, o cartão fica só com o texto. Hover: o cartão sobe, a borda acende e a foto
 * dá zoom dentro do recorte.
 */
export function Frentes({ id, dados }: Props) {
  const { apoio } = conteudo.imagens;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="ls-escuro py-14 md:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
        </Reveal>
      </div>

      <RevealGroup
        como="ul"
        className="mx-auto mt-10 flex max-w-7xl flex-col gap-6 px-6 md:mt-14 md:gap-8 md:px-10"
        intervalo={0.12}
      >
        {dados.itens.map((item, indice) => {
          // uma foto por card, sem repetir: faltando foto, o card fica só com o texto
          const foto = apoio[indice] ?? null;
          return (
            <RevealItem key={item.rotulo} como="li">
              <article className="group flex h-full flex-col gap-6 rounded-cartao border border-hi/15 p-6 transition-[transform,border-color,background-color] duration-300 ease-dvsy hover:border-hi/40 hover:bg-hi/5 motion-safe:hover:-translate-y-1.5 md:flex-row md:items-center md:gap-10 md:p-8">
                {foto ? (
                  <div className="overflow-hidden rounded-xl md:w-[38%] md:shrink-0">
                    <Duotone
                      imagem={foto}
                      sizes="(min-width: 768px) 38vw, 90vw"
                      className="aspect-[16/10] md:aspect-video"
                      classeImagem="transition-transform duration-500 ease-dvsy motion-safe:group-hover:scale-[1.06]"
                      opacidade={0.7}
                    />
                  </div>
                ) : null}

                <div className="min-w-0">
                  <span className="ls-caps text-3xl font-semibold text-(--ls-sand) transition-colors duration-300 ease-dvsy group-hover:text-hi">
                    {String(indice + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-h3 font-semibold text-hi">{item.rotulo}</h3>
                  <p className="mt-3 max-w-3xl text-mid">{item.descricao}</p>
                  <a
                    href={linkDoCta(item.cta)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="micro mt-5 inline-flex min-h-11 items-center gap-2 text-(--ls-sand) transition-colors duration-300 ease-dvsy group-hover:text-hi hover:text-hi"
                  >
                    {item.cta.rotulo}
                    <SetaDiagonal className="size-4 transition-transform duration-300 ease-dvsy motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}
