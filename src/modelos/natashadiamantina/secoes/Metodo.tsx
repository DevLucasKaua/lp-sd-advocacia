import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Ornamento } from "../ui/Ornamento";
import { Pilula } from "../ui/Pilula";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"metodo"> };

/**
 * Painel cinza com o ramo no canto e as etapas numeradas em grade. No
 * celular vira uma linha do tempo com fio tracejado à esquerda.
 */
export function Metodo({ id, dados }: Props) {
  const colunas = dados.etapas.length === 4 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <Secao id={id}>
      <div className="nd-painel bg-carbon">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <Reveal>
            <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
          </Reveal>
          <Ornamento className="hidden h-14 w-44 shrink-0 text-mid md:block" />
        </div>

        <RevealGroup
          como="ol"
          className={`relative mt-10 grid gap-9 md:mt-12 md:gap-x-12 md:gap-y-10 lg:gap-x-16 ${colunas}`}
          intervalo={0.06}
        >
          <div
            aria-hidden
            className="absolute top-3 bottom-3 left-[17px] w-px border-l border-dashed border-line-2 md:hidden"
          />
          {dados.etapas.map((etapa, i) => (
            <RevealItem key={etapa.titulo} como="li" className="relative flex gap-4 md:block">
              <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-accent font-mono text-micro font-medium text-on-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-h3 text-hi md:mt-5">{etapa.titulo}</h3>
                <p className="mt-2 max-w-[52ch] text-body text-mid">{etapa.descricao}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <Reveal atraso={0.1} className="mt-10 flex justify-center md:mt-12">
        <Pilula href={linkDoCta(dados.cta)} variante="secundario">
          {dados.cta.rotulo}
        </Pilula>
      </Reveal>
    </Secao>
  );
}
