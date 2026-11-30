import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/**
 * Índice editorial: título fixo à esquerda e as credenciais em linhas
 * separadas por fio, que deslizam para a direita no hover (a lista de
 * provas da seção Sobre da origem).
 */
export function Credenciais({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="py-14 md:py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:px-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
          </div>
        </Reveal>
        <RevealGroup como="ul" className="flex flex-col">
          {dados.itens.map((item) => (
            <RevealItem key={item.rotulo} como="li" className="border-t border-hi/15 last:border-b">
              <div className="py-5 transition-transform duration-300 ease-dvsy motion-safe:hover:translate-x-3 md:py-6">
                <h3 className="font-display text-h3 font-semibold text-hi">{item.rotulo}</h3>
                {item.detalhe ? <p className="mt-2 text-mid">{item.detalhe}</p> : null}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
