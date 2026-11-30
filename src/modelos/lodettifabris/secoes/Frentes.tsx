import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { LinkCta } from "../ui/LinkCta";
import { Numeral } from "../ui/Numeral";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"frentes"> };

/**
 * Grade de frentes sem cartão ("Nossas soluções" da origem): régua no topo
 * de cada item, numeral dourado, título em serifa, traço curto que cresce no
 * hover e o item sobe 4px.
 */
export function Frentes({ id, dados }: Props) {
  const colunas = dados.itens.length === 4 ? "lg:grid-cols-2" : "lg:grid-cols-3";
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 md:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-12 max-w-2xl md:mb-16">
          <Titulo id={`${id}-titulo`} centralizado>
            {dados.titulo}
          </Titulo>
        </Reveal>
        <RevealGroup
          como="ul"
          className={`grid gap-x-10 gap-y-10 md:grid-cols-2 md:gap-y-12 lg:gap-x-12 ${colunas}`}
        >
          {dados.itens.map((item, i) => (
            <RevealItem
              key={item.rotulo}
              como="li"
              className="group flex flex-col border-t border-line pt-6 transition-[translate] duration-300 ease-out hover:-translate-y-1 md:pt-7"
            >
              <Numeral n={i + 1} />
              <h3 className="mt-3 text-h3">{item.rotulo}</h3>
              <span
                aria-hidden
                className="mt-4 block h-px w-8 origin-left bg-hi transition-transform duration-300 ease-out group-hover:scale-x-[2.5]"
              />
              <p className="mt-4 grow text-body text-mid">{item.descricao}</p>
              <LinkCta href={linkDoCta(item.cta)}>{item.cta.rotulo}</LinkCta>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
