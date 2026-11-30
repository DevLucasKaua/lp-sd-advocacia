import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Marcador } from "../ui/Marcador";
import { TituloSecao } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/** Formação, especializações e associações em duas colunas, cada item com o marcador. */
export function Credenciais({ id, dados }: Props) {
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
          className="mt-10 grid gap-x-10 gap-y-6 border-t border-line pt-10 md:mt-14 sm:grid-cols-2"
        >
          {dados.itens.map((item) => (
            <RevealItem key={item.rotulo} como="li" className="flex items-start gap-4">
              <Marcador className="mt-0.5" />
              <div>
                <h3 className="font-display text-h3 font-semibold text-hi">{item.rotulo}</h3>
                {item.detalhe ? <p className="mt-2 text-small text-mid">{item.detalhe}</p> : null}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
