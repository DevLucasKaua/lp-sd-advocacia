import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Cartao } from "../ui/Cartao";
import { Marcador } from "../ui/Marcador";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/** Situações concretas em cartões sobre o canvas, com o marcador e um CTA centrado. */
export function ParaQuem({ id, dados }: Props) {
  const n = dados.situacoes.length;
  const colunas = n === 4 ? "" : "lg:grid-cols-3";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter bg-canvas py-14 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <TituloSecao id={id}>{dados.titulo}</TituloSecao>
        </Reveal>

        <RevealGroup
          como="ul"
          className={`mt-10 grid gap-6 md:mt-14 md:grid-cols-2 md:gap-8 ${colunas}`}
        >
          {dados.situacoes.map((item) => (
            <RevealItem key={item.titulo} como="li">
              <Cartao como="article" tom="papel" className="h-full">
                <div className="flex items-center gap-3 md:block md:gap-0">
                  <Marcador />
                  <h3 className="font-display text-h3 font-semibold text-hi md:mt-4">
                    {item.titulo}
                  </h3>
                </div>
                <p className="mt-3 text-small text-mid">{item.apoio}</p>
              </Cartao>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal atraso={0.15}>
          <div className="mt-10 flex justify-center md:mt-14">
            <Botao href={linkDoCta(dados.cta)} externo>
              {dados.cta.rotulo}
            </Botao>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
