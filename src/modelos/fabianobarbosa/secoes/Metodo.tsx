import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { WhatsApp } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Pilula } from "../ui/Pilula";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"metodo"> };

/** "Como funciona" da origem: etapas com medalhão numerado ligadas por um fio, CTA centrado abaixo. */
export function Metodo({ id, dados }: Props) {
  const n = dados.etapas.length;
  const colunas = n <= 3 ? "lg:grid-cols-3" : n === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5";
  return (
    <Secao id={id}>
      <Reveal>
        <Titulo id={id} className="max-w-2xl">
          {dados.titulo}
        </Titulo>
      </Reveal>

      <div className="relative mt-12 sm:mt-16">
        <div
          aria-hidden
          className="absolute top-[26px] right-[8%] left-[8%] hidden h-px bg-linear-to-r from-transparent via-hi/15 to-transparent lg:block"
        />
        <RevealGroup
          como="ol"
          className={`grid gap-x-5 gap-y-9 sm:grid-cols-2 sm:gap-y-10 ${colunas}`}
          intervalo={0.1}
        >
          {dados.etapas.map((etapa, i) => (
            <RevealItem key={etapa.titulo} como="li" className="relative">
              <span
                aria-hidden
                className="relative z-1 mb-5 flex size-13 items-center justify-center rounded-full border border-hi/12 bg-canvas font-display text-lg text-hi"
              >
                {i + 1}
              </span>
              <h3 className="text-h3 text-hi">{etapa.titulo}</h3>
              <p className="mt-2.5 text-small font-light text-mid">{etapa.descricao}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <Reveal className="mt-14 text-center sm:mt-16">
        <Pilula href={linkDoCta(dados.cta)} externo icone={<WhatsApp className="size-5" />}>
          {dados.cta.rotulo}
        </Pilula>
      </Reveal>
    </Secao>
  );
}
