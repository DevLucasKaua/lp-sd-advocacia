import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { BotaoCta } from "../ui/BotaoCta";
import { Selo } from "../ui/Selo";

type Props = { id: string; dados: DadosDe<"destaque"> };

/**
 * Frase de destaque entre os fios com o selo, como o divisor da origem, com
 * o apoio numa régua lateral na cor de apoio e o botão de conversa.
 */
export function Destaque({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="bg-canvas py-20">
      <div aria-hidden className="gutter mx-auto flex max-w-[1180px] items-center gap-6">
        <span className="h-px flex-1 bg-line" />
        <Selo className="h-12 w-20 shrink-0 text-(--kb-selo)" />
        <span className="h-px flex-1 bg-line" />
      </div>
      <Reveal className="gutter mx-auto mt-12 flex max-w-[900px] flex-col items-center text-center">
        <h2 id={`${id}-titulo`} className="text-h2 text-hi">
          {dados.frase}
        </h2>
        {dados.apoio ? (
          <p className="mt-7 max-w-[56ch] border-l-[3px] border-(--kb-destaque) pl-3 text-left text-body text-mid">
            {dados.apoio}
          </p>
        ) : null}
        <BotaoCta href={linkDoCta(dados.cta)} className="mt-9 w-full max-w-sm">
          {dados.cta.rotulo}
        </BotaoCta>
      </Reveal>
    </section>
  );
}
