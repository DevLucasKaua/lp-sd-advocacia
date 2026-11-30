import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { WhatsApp } from "@/ui/Icones";
import { Reveal } from "@/ui/Reveal";
import { Pilula } from "../ui/Pilula";
import { comPrata } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"destaque"> };

/** A faixa de acolhimento da origem: uma frase em serifa, centrada, sobre a banda mais clara. */
export function Destaque({ id, dados }: Props) {
  const { inicio, prata } = comPrata(dados.frase);
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative overflow-hidden border-y border-line bg-carbon"
    >
      <div aria-hidden className="fb-halo-topo absolute inset-0 opacity-60" />
      <div className="gutter relative mx-auto max-w-4xl py-14 text-center sm:py-16">
        <Reveal>
          <h2
            id={`${id}-titulo`}
            className="font-display text-[clamp(1.35rem,1rem+1.6vw,1.875rem)] leading-snug text-hi"
          >
            {inicio}
            {prata ? <span className="fb-prata">{prata}</span> : null}
          </h2>
          {dados.apoio ? (
            <p className="mx-auto mt-5 max-w-2xl text-body font-light text-mid">{dados.apoio}</p>
          ) : null}
          <Pilula
            href={linkDoCta(dados.cta)}
            externo
            icone={<WhatsApp className="size-5" />}
            className="mt-8"
          >
            {dados.cta.rotulo}
          </Pilula>
        </Reveal>
      </div>
    </section>
  );
}
