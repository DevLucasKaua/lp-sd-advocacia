import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/**
 * Faixa escura com as situações em índice de duas colunas, cada uma
 * aberta por um fio e um losango. Sem equivalente na origem; reaproveita
 * o índice editorial da seção Sobre, visto de dentro da tinta.
 */
export function ParaQuem({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="ls-escuro py-14 md:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <Titulo id={`${id}-titulo`}>{dados.titulo}</Titulo>
        </Reveal>
        <RevealGroup
          como="ul"
          className="mt-10 grid gap-x-12 md:mt-14 md:grid-cols-2"
          intervalo={0.08}
        >
          {dados.situacoes.map((item) => (
            <RevealItem key={item.titulo} como="li" className="border-t border-hi/15">
              <div className="flex gap-4 py-6 transition-transform duration-300 ease-dvsy motion-safe:hover:translate-x-3">
                <span aria-hidden className="mt-3 size-2 shrink-0 rotate-45 bg-(--ls-sand)" />
                <div>
                  <h3 className="font-display text-h3 font-semibold text-hi">{item.titulo}</h3>
                  <p className="mt-2 text-mid">{item.apoio}</p>
                </div>
              </div>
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
