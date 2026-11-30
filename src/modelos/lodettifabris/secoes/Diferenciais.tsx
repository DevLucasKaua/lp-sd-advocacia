import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { LinkCta } from "../ui/LinkCta";
import { Numeral } from "../ui/Numeral";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

/**
 * Título fixo à esquerda e, à direita, os pilares numerados em réguas (a
 * lista "01 02 03" da seção do advogado na origem), cada um com o seu CTA.
 */
export function Diferenciais({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 md:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
          </div>
        </Reveal>
        <RevealGroup como="ol" className="mt-10 lg:mt-0">
          {dados.itens.map((item, i) => (
            <RevealItem
              key={item.rotulo}
              como="li"
              className="flex gap-5 border-t border-line py-6 last:border-b md:gap-8 md:py-7"
            >
              <Numeral n={i + 1} className="pt-1.5" />
              <div className="flex flex-col">
                <h3 className="text-h3">{item.rotulo}</h3>
                <p className="mt-3 max-w-[60ch] text-body text-mid">{item.descricao}</p>
                <LinkCta href={linkDoCta(item.cta)}>{item.cta.rotulo}</LinkCta>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
