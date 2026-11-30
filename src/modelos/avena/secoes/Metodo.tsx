import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "../ui/Revela";
import { Botao } from "../ui/Botao";
import { Observador } from "../ui/Observador";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"metodo"> };

const COLUNAS: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

/**
 * Etapas numa linha do tempo horizontal: o fio de cima se desenha quando a
 * lista aparece e cada etapa entra em sequência. A introdução é a caixa
 * areia; `documentos` (o que separar antes da conversa) vira uma régua de
 * itens com seta antes do botão.
 */
export function Metodo({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-20">
          <Titulo
            id={`${id}-titulo`}
            titulo={dados.titulo}
            eyebrow={dados.eyebrow}
            enfase={dados.enfase}
            classeTitulo="max-w-[15ch]"
          />
          {dados.introducao ? (
            <Reveal atraso={0.1}>
              <p
                data-tom="areia"
                className="rounded-cartao bg-canvas px-7 py-6 text-[1.15rem] leading-[1.6] text-hi sm:px-9 sm:py-8"
              >
                {dados.introducao}
              </p>
            </Reveal>
          ) : null}
        </div>

        <Observador className="relative mt-20 sm:mt-24">
          <span
            aria-hidden
            className="fio-h absolute top-[1.35rem] left-0 hidden w-full lg:block"
          />
          <RevealGroup
            como="ol"
            className={`relative grid gap-10 sm:grid-cols-2 lg:gap-8 ${COLUNAS[dados.etapas.length] ?? ""}`}
            intervalo={0.14}
          >
            {dados.etapas.map((etapa, i) => (
              <RevealItem
                key={etapa.titulo}
                como="li"
                className="relative border-l border-line pl-6 lg:border-l-0 lg:pl-0"
              >
                <span className="relative z-10 inline-grid size-11 place-items-center rounded-full border border-line-2 bg-canvas font-display text-[1.35rem] text-hi">
                  {i + 1}
                </span>
                <h3 className="mt-6 font-display text-h3 text-hi">{etapa.titulo}</h3>
                <p className="mt-3 max-w-[34ch] text-mid">{etapa.descricao}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Observador>

        {dados.documentos ? (
          <Reveal className="mt-20 grid gap-8 border-t border-line pt-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h3 className="font-display text-h3 text-hi">{dados.documentos.titulo}</h3>
            <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
              {dados.documentos.itens.map((item) => (
                <li key={item} className="seta text-mid">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}

        <Reveal className="mt-16">
          <Botao href={linkDoCta(dados.cta)} externo whatsapp>
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
