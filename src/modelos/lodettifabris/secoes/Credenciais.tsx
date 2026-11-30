import type { DadosDe } from "@/conteudo/schema";
import { RevealGroup, RevealItem } from "@/ui/Reveal";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/**
 * Faixa de credenciais entre duas réguas, itens em caixa alta separados por
 * fios verticais a partir de md (a faixa "OAB · anos · cidade" da origem).
 */
export function Credenciais({ id, dados }: Props) {
  const n = dados.itens.length;
  const colunas = n <= 2 ? "md:grid-cols-2" : n === 3 ? "md:grid-cols-3" : "md:grid-cols-4";
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter border-y border-line">
      <h2 id={`${id}-titulo`} className="sr-only">
        {dados.titulo}
      </h2>
      <RevealGroup
        como="ul"
        className={`mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-8 py-10 md:gap-x-0 md:py-14 ${colunas}`}
      >
        {dados.itens.map((item) => (
          <RevealItem
            key={item.rotulo}
            como="li"
            className="px-2 text-center md:border-l md:border-line md:px-6 md:nth-[4n+1]:border-l-0"
          >
            <p className="micro text-hi md:text-[0.8125rem]">{item.rotulo}</p>
            {item.detalhe ? <p className="mt-2 text-small text-mid">{item.detalhe}</p> : null}
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
