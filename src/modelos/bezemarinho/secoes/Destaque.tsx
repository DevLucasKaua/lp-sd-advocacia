import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { BotaoConversa } from "../ui/BotaoConversa";

type Props = { id: string; dados: DadosDe<"destaque"> };

/**
 * O banner de reforço da origem (services-cta-banner): caixa de ameixa com
 * brilho terracota no canto, frase e apoio à esquerda e o botão verde à
 * direita.
 */
export function Destaque({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-10 sm:py-14">
      <Reveal className="mx-auto max-w-[1180px]">
        <div className="bm-fundo-banner rounded-[22px] p-8 text-center text-(--bm-luz) shadow-[0_10px_28px_rgb(62_42_57/0.12)] md:flex md:items-center md:justify-between md:gap-8 md:p-12 md:text-left">
          <div className="max-w-[580px]">
            <h2
              id={`${id}-titulo`}
              className="text-[1.75rem] leading-tight font-bold text-(--bm-luz)"
            >
              {dados.frase}
            </h2>
            {dados.apoio ? <p className="mt-2 text-(--bm-luz-mid)">{dados.apoio}</p> : null}
          </div>
          <BotaoConversa href={linkDoCta(dados.cta)} className="mt-6 shrink-0 md:mt-0">
            {dados.cta.rotulo}
          </BotaoConversa>
        </div>
      </Reveal>
    </section>
  );
}
