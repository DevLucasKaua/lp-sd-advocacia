import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/**
 * Índice editorial das credenciais: título à esquerda e, à direita, linhas
 * separadas por fio com o rótulo em Bodoni e o detalhe em caixa alta
 * condensada. Cada linha desliza para a direita no hover.
 */
export function Credenciais({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="bg-canvas py-14 md:py-20 lg:py-28">
      <div className="gutter mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <Reveal>
          <TituloSecao id={`${id}-titulo`} className="lg:sticky lg:top-28">
            {dados.titulo}
          </TituloSecao>
        </Reveal>

        <RevealGroup como="ul" intervalo={0.08} className="flex flex-col border-t border-hi/15">
          {dados.itens.map((item) => (
            <RevealItem key={item.rotulo} como="li" className="border-b border-hi/15">
              <div className="flex flex-col gap-1.5 py-5 transition-transform duration-300 ease-out motion-safe:hover:translate-x-3 md:flex-row md:items-baseline md:justify-between md:gap-8">
                <h3 className="font-display text-xl font-medium text-hi md:text-2xl">
                  {item.rotulo}
                </h3>
                {item.detalhe ? (
                  <p className="micro shrink-0 text-low md:max-w-[40%] md:text-right">
                    {item.detalhe}
                  </p>
                ) : null}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
