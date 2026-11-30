import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { CabecalhoSecao } from "../ui/CabecalhoSecao";
import { Pino, SetaLink } from "../ui/Icones";

type Props = { id: string; dados: DadosDe<"unidades"> };

/** Cartões brancos com pino terracota, cidade, endereço e link para o mapa. */
export function Unidades({ id, dados }: Props) {
  const n = dados.unidades.length;
  const colunas =
    n === 1
      ? "max-w-md"
      : n === 2
        ? "max-w-[820px] sm:grid-cols-2"
        : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <CabecalhoSecao id={id} rotulo="Onde atender" titulo={dados.titulo} apoio={dados.apoio} />
        </Reveal>
        <RevealGroup como="ul" className={`mx-auto mt-12 grid gap-5 ${colunas}`}>
          {dados.unidades.map((u) => (
            <RevealItem key={`${u.cidade}-${u.uf}`} como="li">
              <article className="flex h-full gap-4 rounded-cartao border border-hi/8 bg-panel p-6 shadow-[0_2px_10px_rgb(62_42_57/0.05)]">
                <span
                  aria-hidden
                  className="grid size-11 shrink-0 place-items-center rounded-cartao border border-(--bm-terracotta)/25 bg-(--bm-terracotta)/12 text-(--bm-terracotta-texto)"
                >
                  <Pino className="size-5" />
                </span>
                <div>
                  <h3 className="text-h3 text-hi">
                    {u.cidade}/{u.uf}
                  </h3>
                  <address className="mt-1.5 text-small text-mid not-italic">{u.endereco}</address>
                  <a
                    href={urlMapa(u.consultaMapa)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex min-h-11 items-center gap-2 text-small font-bold text-hi transition-colors duration-300 ease-dvsy hover:text-(--bm-terracotta-texto)"
                  >
                    Ver no mapa
                    <SetaLink className="size-4" />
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
