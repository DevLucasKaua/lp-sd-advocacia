import type { DadosDe } from "@/conteudo/schema";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { CabecaSecao } from "../ui/CabecaSecao";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/**
 * Credenciais como a tabela de prêmios de um escritório de arquitetura:
 * uma linha por item, índice em mono, título à esquerda e detalhe à
 * direita; quando a credencial é uma pessoa da equipe, a OAB e a atuação
 * entram como colunas técnicas.
 */
export function Credenciais({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-20 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <CabecaSecao id={id} titulo={dados.titulo} reserva="Credenciais" />
        <RevealGroup
          como="ul"
          className="mt-12 border-b border-line md:mt-16 lg:ml-[calc((100%+2rem)/12*4)]"
        >
          {dados.itens.map((item) => (
            <RevealItem
              key={item.rotulo}
              como="li"
              className="grid gap-x-6 gap-y-1 border-t border-line py-5 sm:grid-cols-2 md:py-6"
            >
              <h3 className="text-[1.1875rem] leading-snug font-medium tracking-[-0.01em] text-hi">
                {item.rotulo}
              </h3>
              <div className="text-body text-mid">
                {item.detalhe ? <p>{item.detalhe}</p> : null}
                {item.oab || item.atuacao ? (
                  <p className="tr-mono mt-1 text-low">
                    {[item.oab, item.atuacao].filter(Boolean).join(" · ")}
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
