import type { DadosDe } from "@/conteudo/schema";
import { RevealGroup, RevealItem } from "@/ui/Reveal";
import { equipeComRetratos } from "../ui/equipe";
import { Palavras } from "../ui/Palavras";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/**
 * Registro e credenciais como dossiê de fios finos, com o fio de acento no
 * hover. Quando a equipe já aparece em foto no Sobre, as pessoas saem daqui
 * e fica só o resto (sem resto, a seção não aparece).
 */
export function Credenciais({ id, dados }: Props) {
  const equipe = equipeComRetratos();
  const itens = equipe ? dados.itens.filter((item) => !equipe.pessoas.includes(item)) : dados.itens;
  if (!itens.length) return null;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative border-t border-line bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1680px]">
        <h2 id={`${id}-titulo`} className="mf-titulo text-[clamp(2.4rem,1rem+3.6vw,5rem)]">
          <Palavras texto={dados.titulo} />
        </h2>

        <RevealGroup como="ul" className="mt-16 border-b border-line" intervalo={0.07}>
          {itens.map((item, i) => {
            const extra = [item.oab, item.atuacao].filter(Boolean).join(" · ");
            return (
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
                </span>
                {item.detalhe || extra ? (
                  <span className="text-mid sm:pt-1">
                    {item.detalhe}
                    {item.detalhe && extra ? <br /> : null}
                    {extra ? <span className="mf-tecnico text-low">{extra}</span> : null}
                  </span>
                ) : null}
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
