import type { DadosDe } from "@/conteudo/schema";
import { Cabeca } from "../ui/Cabeca";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { classeSecao, miolo } from "../ui/estilos";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/**
 * Formação e registros como uma tabela leve sobre a página: um fio por
 * linha, o marco quadrado na cor de ênfase, o título em Fraunces e o
 * detalhe ao lado. Sem lote: é a pausa entre os blocos de cor.
 */
export function Credenciais({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={classeSecao}>
      <div className={miolo}>
        <Cabeca id={id} titulo={dados.titulo} />
        <RevealGroup como="ul" className="mt-12 border-b border-line md:mt-16">
          {dados.itens.map((item) => (
            <RevealItem
              key={item.rotulo}
              como="li"
              className="grid gap-x-8 gap-y-2 border-t border-line py-6 md:grid-cols-12 md:items-baseline"
            >
              <h3 className="flex items-baseline gap-4 text-[1.375rem] leading-snug text-hi md:col-span-6">
                <span
                  aria-hidden
                  className="ch-marco inline-block size-2.5 shrink-0 translate-y-[-0.15em]"
                />
                {item.rotulo}
              </h3>
              {item.detalhe ? (
                <p className="pl-6.5 text-body text-mid md:col-span-6 md:pl-0">{item.detalhe}</p>
              ) : null}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
