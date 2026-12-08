import type { DadosDe } from "@/conteudo/schema";
import { RevealGroup, RevealItem } from "@/ui/Reveal";
import { Palavras } from "../ui/Palavras";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/**
 * Credenciais como dossiê: linhas de fio fino, índice técnico, o título na
 * display e o detalhe à direita. O fio de acento corre ao passar o ponteiro.
 */
export function Credenciais({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative border-t border-line bg-canvas py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-[1680px] gap-12 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 id={`${id}-titulo`} className="mf-titulo text-[clamp(2.2rem,1rem+3.6vw,4.8rem)]">
            <Palavras texto={dados.titulo} />
          </h2>
        </div>
        <RevealGroup como="ul" className="border-b border-line" intervalo={0.07}>
          {dados.itens.map((item, i) => (
            <RevealItem
              key={item.rotulo}
              como="li"
              className="mf-fio grid gap-x-8 gap-y-2 border-t border-line py-7 sm:grid-cols-[4rem_1fr_minmax(0,0.9fr)]"
            >
              <span className="mf-tecnico pt-1 text-[color:var(--mf-apoio)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mf-display text-[clamp(1.5rem,1.1rem+1.2vw,2.3rem)] text-hi">
                {item.rotulo}
                {item.atuacao ? (
                  <span className="mt-2 block font-sans text-[1.0625rem] font-normal tracking-normal normal-case text-mid [font-stretch:100%]">
                    {item.atuacao}
                    {item.oab ? ` · ${item.oab}` : ""}
                  </span>
                ) : null}
              </span>
              {item.detalhe ? <span className="text-mid sm:pt-1">{item.detalhe}</span> : null}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
