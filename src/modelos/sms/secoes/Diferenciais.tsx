import type { DadosDe } from "@/conteudo/schema";
import { RevealGroup, RevealItem } from "@/ui/Reveal";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

const ROMANOS = ["I", "II", "III", "IV"];

/**
 * Diferenciais em síntese: título e introdução numa linha, e os itens
 * em colunas curtas com o numeral romano em itálico bege. Sem link por item:
 * os botões de WhatsApp ficam nas seções vizinhas.
 */
export function Diferenciais({ id, dados }: Props) {
  // uma linha de colunas iguais, sem célula vazia no fim da grade de fios
  const n = dados.itens.length;
  const colunas =
    n === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : n === 3 ? "md:grid-cols-3" : "sm:grid-cols-2";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative border-t border-line bg-canvas py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            {dados.eyebrow ? <Rotulo>{dados.eyebrow}</Rotulo> : null}
            <h2
              id={`${id}-titulo`}
              className="mf-titulo mt-6 max-w-[16ch] text-[clamp(2.3rem,1.2rem+3.4vw,4.6rem)]"
            >
              <Palavras texto={dados.titulo} enfase={dados.enfase} />
            </h2>
          </div>
          {dados.introducao ? (
            <p className="max-w-[40ch] text-lead text-mid lg:justify-self-end">
              {dados.introducao}
            </p>
          ) : null}
        </div>

        <RevealGroup
          como="ol"
          className={`mt-12 grid gap-px overflow-hidden border border-line bg-line lg:mt-16 ${colunas}`}
          intervalo={0.08}
        >
          {dados.itens.map((item, i) => (
            <RevealItem key={item.rotulo} como="li" className="mf-fio bg-canvas p-7 sm:p-8">
              <span
                aria-hidden
                className="mf-display mf-enfase text-[clamp(2rem,1.6rem+1.2vw,2.8rem)]"
              >
                {ROMANOS[i] ?? i + 1}.
              </span>
              <h3 className="mf-display mt-4 text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] text-hi">
                {item.rotulo}
              </h3>
              <p className="mt-3 text-mid">{item.descricao}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
