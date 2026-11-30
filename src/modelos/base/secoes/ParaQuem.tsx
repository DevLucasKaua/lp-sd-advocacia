import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "@/ui/Botao";
import { Cartao } from "@/ui/Cartao";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { TituloSecao } from "@/ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/** Situações concretas, escritas do ponto de vista de quem chega à página. */
export function ParaQuem({ id, dados }: Props) {
  const n = dados.situacoes.length;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-carbon py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
        </Reveal>
        <RevealGroup como="ul" className="mt-10 grid gap-3 lg:grid-cols-6">
          {dados.situacoes.map((item, indice) => (
            <RevealItem
              key={item.titulo}
              como="li"
              className={n % 3 === 2 && indice >= n - 2 ? "lg:col-span-3" : "lg:col-span-2"}
            >
              <Cartao como="article" className="h-full p-6 sm:p-8">
                <h3 className="text-h3 font-sans text-hi">{item.titulo}</h3>
                <p className="mt-3 text-small text-mid">{item.apoio}</p>
              </Cartao>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal atraso={0.1}>
          <Botao href={linkDoCta(dados.cta)} externo className="mt-10">
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
