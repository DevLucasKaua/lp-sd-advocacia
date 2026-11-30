import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Numeral } from "../ui/Numeral";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"metodo"> };

/**
 * Banda de tinta (o "primeiro passo" da origem): título e botão claro à
 * esquerda, etapas numeradas em réguas claras à direita.
 */
export function Metodo({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="lf-banda bg-hi">
      <div className="gutter mx-auto max-w-6xl py-16 md:py-20 lg:grid lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-28">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <Titulo id={`${id}-titulo`} className="text-invert">
              {dados.titulo}
            </Titulo>
            <div className="mt-8">
              <Botao href={linkDoCta(dados.cta)} variante="claro">
                {dados.cta.rotulo}
              </Botao>
            </div>
          </div>
        </Reveal>
        <RevealGroup como="ol" className="mt-12 lg:mt-0">
          {dados.etapas.map((etapa, i) => (
            <RevealItem
              key={etapa.titulo}
              como="li"
              className="flex gap-5 border-t border-invert/15 py-6 last:border-b md:gap-8 md:py-7"
            >
              <Numeral n={i + 1} className="pt-1.5" />
              <div>
                <h3 className="text-h3 text-invert">{etapa.titulo}</h3>
                <p className="mt-3 max-w-[56ch] text-body text-invert/70">{etapa.descricao}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
