import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Check, SetaLink } from "../ui/Icones";
import { Retrato } from "../ui/Retrato";
import { Rotulo } from "../ui/Rotulo";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

/**
 * O segundo bloco institucional da origem, espelhado: à esquerda os pilares
 * em fichas brancas com check terracota (about__pillar-item), à direita a
 * foto de apoio em cartão 4:5 com a placa no canto.
 */
export function Diferenciais({ id, dados }: Props) {
  const { escritorio, imagens } = conteudo;
  const foto = imagens.apoio[0] ?? imagens.retrato;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <Reveal className="flex flex-col items-start gap-5">
            <Rotulo>Como trabalhamos</Rotulo>
            <h2 id={`${id}-titulo`} className="text-h2 text-hi">
              {dados.titulo}
            </h2>
          </Reveal>
          <RevealGroup como="ul" className="mt-7 flex flex-col gap-3.5">
            {dados.itens.map((item) => (
              <RevealItem key={item.rotulo} como="li">
                <article className="flex gap-3.5 rounded-cartao border border-hi/8 bg-panel px-4 py-4 shadow-[0_2px_10px_rgb(62_42_57/0.05)] sm:px-5">
                  <span
                    aria-hidden
                    className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-(--bm-terracotta)/15 text-(--bm-terracotta-texto)"
                  >
                    <Check className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-body font-extrabold text-hi">{item.rotulo}</h3>
                    <p className="mt-1 text-small text-mid">{item.descricao}</p>
                    <a
                      href={linkDoCta(item.cta)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex min-h-11 items-center gap-2 text-small font-bold text-hi transition-colors duration-300 ease-dvsy hover:text-(--bm-terracotta-texto)"
                    >
                      {item.cta.rotulo}
                      <SetaLink className="size-4" />
                    </a>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal atraso={0.1} className="lg:order-last">
          <figure className="relative aspect-4/5 overflow-hidden rounded-[22px] border border-hi/12 bg-(--bm-plum) shadow-[0_20px_48px_rgb(62_42_57/0.12)]">
            <Retrato imagem={foto} sizes="(min-width: 1024px) 40vw, 100vw" />
            <figcaption className="absolute bottom-5 left-5 rounded-cartao border border-(--bm-champagne)/30 bg-(--bm-plum-dark)/92 px-5 py-3.5 backdrop-blur-md">
              <p className="text-small font-extrabold text-(--bm-champagne)">{escritorio.nome}</p>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
