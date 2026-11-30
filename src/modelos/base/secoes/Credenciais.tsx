import type { DadosDe } from "@/conteudo/schema";
import { Selo } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { TituloSecao } from "@/ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/** Formação, especializações e associações, em lista de duas colunas. */
export function Credenciais({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-carbon py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
        </Reveal>
        <RevealGroup
          como="ul"
          className="mt-10 grid gap-x-10 gap-y-6 border-t border-line pt-10 sm:grid-cols-2"
        >
          {dados.itens.map((item) => (
            <RevealItem key={item.rotulo} como="li" className="flex gap-4">
              <Selo className="mt-0.5 size-5 shrink-0 text-accent" />
              <div>
                <h3 className="text-h3 font-sans text-hi">{item.rotulo}</h3>
                {item.detalhe ? <p className="mt-2 text-small text-mid">{item.detalhe}</p> : null}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
