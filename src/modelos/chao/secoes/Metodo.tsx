import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { WhatsApp } from "@/ui/Icones";
import { Botao } from "../ui/Botao";
import { Cabeca } from "../ui/Cabeca";
import { Lote } from "../ui/Lote";
import { Reveal, RevealGroup, RevealItem } from "../ui/Revela";
import { miolo } from "../ui/estilos";

type Props = { id: string; dados: DadosDe<"metodo"> };

const COLUNAS: Record<number, string> = {
  3: "lg:grid-cols-[1fr_auto_1fr_auto_1fr]",
  4: "lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]",
  5: "lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr]",
};

/**
 * Do primeiro contato à escritura: uma faixa inteira de terra com as etapas
 * lado a lado e uma cerca (mourão e fios, em CSS) entre uma e outra; no
 * celular as etapas empilham e a cerca deita. O número da etapa é a ordem
 * de verdade, então fica. Os documentos para separar vêm num lote de barro
 * dentro da faixa.
 */
export function Metodo({ id, dados }: Props) {
  const total = dados.etapas.length;
  return (
    <Lote
      cor="terra"
      como="section"
      id={id}
      rotulo={`${id}-titulo`}
      sulco={34}
      className="gutter py-20 md:py-28 lg:py-32"
    >
      <div className={miolo}>
        <Cabeca
          id={id}
          titulo={dados.titulo}
          eyebrow={dados.eyebrow}
          enfase={dados.enfase}
          introducao={dados.introducao}
        />
        <RevealGroup como="ol" className={`mt-14 grid md:mt-20 ${COLUNAS[total] ?? COLUNAS[4]}`}>
          {dados.etapas.flatMap((etapa, i) => {
            const passo = (
              <RevealItem
                key={etapa.titulo}
                como="li"
                className="py-2 lg:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <p
                  aria-hidden
                  className="ch-enfase ch-num font-display text-[clamp(2.75rem,2rem+2vw,4rem)] leading-none font-semibold [font-variation-settings:'SOFT'_70]"
                >
                  {i + 1}
                </p>
                <h3 className="mt-5 text-h3 text-hi">
                  <span className="sr-only">
                    Etapa {i + 1} de {total}:{" "}
                  </span>
                  {etapa.titulo}
                </h3>
                <p className="mt-3 max-w-[36ch] text-body text-mid">{etapa.descricao}</p>
              </RevealItem>
            );
            if (i === total - 1) return [passo];
            return [
              passo,
              <li key={`${etapa.titulo}-cerca`} aria-hidden className="ch-item my-6 lg:my-0">
                <span className="ch-cerca-x block h-3 lg:hidden" />
                <span className="ch-cerca hidden h-full w-3 lg:block" />
              </li>,
            ];
          })}
        </RevealGroup>

        {dados.documentos ? (
          <Reveal className="mt-16 md:mt-20">
            <Lote cor="barro" className="grid gap-6 p-7 md:grid-cols-12 md:gap-8 md:p-10">
              <h3 className="text-[1.5rem] leading-tight text-hi md:col-span-4">
                {dados.documentos.titulo}
              </h3>
              <ul className="grid gap-x-8 sm:grid-cols-2 md:col-span-8">
                {dados.documentos.itens.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-baseline gap-3 border-b border-line py-3 text-body text-hi"
                  >
                    <span aria-hidden className="ch-marco inline-block size-2 shrink-0" />
                    {doc}
                  </li>
                ))}
              </ul>
            </Lote>
          </Reveal>
        ) : null}

        <Reveal className="mt-12">
          <Botao href={linkDoCta(dados.cta)} icone={<WhatsApp className="size-4" />}>
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </Lote>
  );
}
