import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { SetaDiagonal } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Losango } from "../ui/Icones";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"frentes"> };

/**
 * Seção clara com as frentes em cartões numerados (número em Oswald no canto,
 * losango em caixa arredondada, título em Bodoni). No hover o cartão sobe e a
 * borda escurece; o link de cada cartão abre o WhatsApp com a mensagem da
 * frente.
 */
export function Frentes({ id, dados }: Props) {
  const colunas = dados.itens.length === 4 ? "lg:grid-cols-2" : "lg:grid-cols-3";
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="bg-canvas py-14 md:py-20 lg:py-28">
      <div className="gutter mx-auto max-w-6xl">
        <Reveal>
          <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
        </Reveal>

        <RevealGroup
          como="ul"
          intervalo={0.12}
          className={`mt-10 grid items-stretch gap-6 md:mt-14 md:grid-cols-2 md:gap-8 ${colunas}`}
        >
          {dados.itens.map((item, indice) => (
            <RevealItem
              key={item.rotulo}
              como="li"
              className="group flex h-full flex-col rounded-cartao border border-hi/15 bg-panel p-6 transition-[transform,border-color] duration-300 ease-out hover:border-hi/50 motion-safe:hover:-translate-y-1.5 md:p-8"
            >
              <div className="flex items-center justify-between">
                <span
                  aria-hidden
                  className="caps text-3xl font-semibold text-hi/35 transition-colors duration-300 group-hover:text-hi"
                >
                  {String(indice + 1)}
                </span>
                <span
                  aria-hidden
                  className="flex size-12 items-center justify-center rounded-xl border border-hi/70 text-hi"
                >
                  <Losango className="size-2.5" />
                </span>
              </div>
              <h3 className="mt-6 font-display text-h3 font-semibold text-hi">{item.rotulo}</h3>
              <p className="mt-3 grow text-mid">{item.descricao}</p>
              <a
                href={linkDoCta(item.cta)}
                target="_blank"
                rel="noopener noreferrer"
                className="link-regua caps mt-6 inline-flex min-h-11 items-center gap-2 self-start text-sm tracking-[0.05em] text-hi transition-colors duration-200"
                style={{ "--regua-offset": "0.5rem" } as React.CSSProperties}
              >
                {item.cta.rotulo}
                <SetaDiagonal className="size-4" />
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
