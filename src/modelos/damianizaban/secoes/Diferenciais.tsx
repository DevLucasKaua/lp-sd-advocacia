import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { SetaDiagonal } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

/**
 * Banner escuro arredondado dentro de um envelope claro mais largo que o
 * container padrão. Os diferenciais são linhas numeradas separadas por fio
 * (número em Oswald, título em Bodoni, texto e o link da linha), que deslizam
 * no hover.
 */
export function Diferenciais({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="bg-canvas py-14 md:py-20 lg:py-28">
      <div className="gutter mx-auto max-w-7xl">
        <Reveal>
          <div
            data-escuro=""
            className="relative overflow-hidden rounded-3xl bg-canvas p-8 md:p-12 lg:p-16"
          >
            <TituloSecao id={`${id}-titulo`} className="max-w-3xl">
              {dados.titulo}
            </TituloSecao>

            <RevealGroup como="ul" intervalo={0.08} className="mt-10 flex flex-col md:mt-14">
              {dados.itens.map((item, indice) => (
                <RevealItem
                  key={item.rotulo}
                  como="li"
                  className="group border-t border-hi/15 last:border-b"
                >
                  <div className="grid gap-2 py-5 transition-transform duration-300 ease-out motion-safe:hover:translate-x-3 md:grid-cols-[3rem_minmax(0,300px)_1fr] md:items-baseline md:gap-8 md:py-6">
                    <span
                      aria-hidden
                      className="caps text-2xl text-low transition-colors duration-300 group-hover:text-hi"
                    >
                      {String(indice + 1)}
                    </span>
                    <h3 className="font-display text-h3 font-semibold text-hi">{item.rotulo}</h3>
                    <div>
                      <p className="max-w-[62ch] text-mid">{item.descricao}</p>
                      <a
                        href={linkDoCta(item.cta)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-regua caps mt-2 inline-flex min-h-11 items-center gap-2 text-sm tracking-[0.05em] text-hi transition-colors duration-200"
                        style={{ "--regua-offset": "0.5rem" } as React.CSSProperties}
                      >
                        {item.cta.rotulo}
                        <SetaDiagonal className="size-4" />
                      </a>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
