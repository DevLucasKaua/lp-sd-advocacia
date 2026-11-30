import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";

type Props = { id: string; dados: DadosDe<"destaque"> };

/** Banda curta de tinta, centrada: frase, apoio e um botão. Sem foto e sem numeral. */
export function Destaque({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-tom="tinta"
      className="gutter bg-(--color-tinta) py-16 md:py-20"
    >
      <div className="mx-auto max-w-xl text-center md:max-w-2xl">
        <Reveal>
          <h2
            id={`${id}-titulo`}
            className="font-display text-h2 font-semibold text-(--color-tinta-hi)"
          >
            {dados.frase}
          </h2>
        </Reveal>
        {dados.apoio ? (
          <Reveal atraso={0.1}>
            <p className="mt-4 text-(--color-tinta-mid)">{dados.apoio}</p>
          </Reveal>
        ) : null}
        <Reveal atraso={0.2}>
          <Botao href={linkDoCta(dados.cta)} externo className="mt-8 w-full max-w-xs sm:w-auto">
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
