import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { WhatsApp } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "../ui/Revela";
import { Botao } from "../ui/Botao";
import { CabecaSecao } from "../ui/CabecaSecao";
import { doisDigitos } from "../ui/indice";

type Props = { id: string; dados: DadosDe<"metodo"> };

const COLUNAS: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

/**
 * Método como linha do tempo horizontal de obra: uma régua que se desenha
 * da esquerda para a direita enquanto atravessa a tela (CSS ligado à
 * rolagem, sem JavaScript) e um marco quadrado por etapa, com "Etapa 01"
 * em mono, título e descrição. No celular a régua fica vertical
 * à esquerda. Os documentos, quando existem, viram uma lista técnica em
 * duas colunas.
 */
export function Metodo({ id, dados }: Props) {
  const total = dados.etapas.length;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-20 md:py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <CabecaSecao
          id={id}
          titulo={dados.titulo}
          eyebrow={dados.eyebrow}
          enfase={dados.enfase}
          reserva="Método"
          introducao={dados.introducao}
        />

        <div className="relative mt-14 md:mt-20">
          {/* régua: horizontal no desktop, vertical no celular */}
          <span
            aria-hidden
            className="tr-desenha-y absolute top-0 bottom-0 left-[5px] w-px origin-top bg-hi lg:hidden"
          />
          <span
            aria-hidden
            className="tr-desenha-x absolute inset-x-0 top-[5px] hidden h-px origin-left bg-hi lg:block"
          />
          <RevealGroup
            como="ol"
            intervalo={0.14}
            className={`grid gap-y-12 lg:gap-x-10 ${COLUNAS[total] ?? "lg:grid-cols-4"}`}
          >
            {dados.etapas.map((etapa, i) => (
              <RevealItem key={etapa.titulo} como="li" className="relative pl-10 lg:pt-12 lg:pl-0">
                <span
                  aria-hidden
                  className="absolute top-1.5 left-0 block size-[11px] bg-accent lg:top-0"
                />
                <p className="tr-mono text-low">
                  <span className="tr-rotulo">Etapa {doisDigitos(i + 1)}</span>
                  <span aria-hidden> / {doisDigitos(total)}</span>
                </p>
                <h3 className="mt-3 text-h3 text-hi">{etapa.titulo}</h3>
                <p className="mt-3 max-w-[38ch] text-body text-mid">{etapa.descricao}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        {dados.documentos ? (
          <Reveal className="mt-20 grid gap-6 border-t border-line pt-5 md:grid-cols-12 md:gap-8">
            <h3 className="tr-mono text-low md:col-span-4 lg:col-span-3">
              {dados.documentos.titulo}
            </h3>
            <ul className="grid gap-x-8 sm:grid-cols-2 md:col-span-8 lg:col-start-5">
              {dados.documentos.itens.map((doc, i) => (
                <li
                  key={doc}
                  className="flex items-baseline gap-4 border-b border-line py-3 text-body text-hi"
                >
                  <span aria-hidden className="tr-mono tr-rotulo w-6 shrink-0">
                    {doisDigitos(i + 1)}
                  </span>
                  {doc}
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}

        <Reveal className="mt-14 lg:ml-[calc((100%+2rem)/12*4)]">
          <Botao href={linkDoCta(dados.cta)} icone={<WhatsApp className="size-4" />}>
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
