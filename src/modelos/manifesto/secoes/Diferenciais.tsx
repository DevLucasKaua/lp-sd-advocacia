import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { RevealGroup, RevealItem } from "@/ui/Reveal";
import { Acende } from "../ui/Acende";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

const ROMANOS = ["I", "II", "III", "IV"];

/**
 * Princípios do manifesto: cada diferencial é um artigo numerado em romano,
 * o título na display e a descrição ao lado, com o link para a conversa.
 * A introdução, quando há, acende palavra por palavra.
 */
export function Diferenciais({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative border-t border-line bg-canvas py-24 sm:py-36"
    >
      <div className="mx-auto max-w-[1680px]">
        {dados.eyebrow ? <Rotulo>{dados.eyebrow}</Rotulo> : null}
        <h2 id={`${id}-titulo`} className="mf-titulo mt-6 max-w-[16ch]">
          <Palavras texto={dados.titulo} enfase={dados.enfase} />
        </h2>
        {dados.introducao ? (
          <Acende
            texto={dados.introducao}
            className="mt-10 max-w-[40ch] text-[clamp(1.5rem,1.1rem+1.1vw,2.1rem)] leading-[1.3] text-hi"
          />
        ) : null}

        <RevealGroup como="ol" className="mt-16 border-b border-line sm:mt-24" intervalo={0.08}>
          {dados.itens.map((item, i) => (
            <RevealItem
              key={item.rotulo}
              como="li"
              className="mf-fio group grid gap-x-10 gap-y-4 border-t border-line py-10 lg:grid-cols-[8rem_1.1fr_1fr] lg:py-14"
            >
              <span
                aria-hidden
                className="mf-display text-[clamp(2.4rem,1.6rem+2.4vw,4rem)] text-[color:var(--mf-enfase)]"
              >
                {ROMANOS[i] ?? i + 1}.
              </span>
              <h3 className="mf-display text-[clamp(2rem,1.2rem+2.6vw,4rem)] text-hi transition-transform duration-700 ease-dvsy lg:group-hover:translate-x-2">
                {item.rotulo}
              </h3>
              <div className="flex flex-col items-start gap-6">
                <p className="max-w-[44ch] text-mid">{item.descricao}</p>
                <a
                  href={linkDoCta(item.cta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-regua mf-tecnico inline-flex min-h-11 items-center text-hi"
                  style={{ "--regua-offset": "0.55rem" } as React.CSSProperties}
                >
                  {item.cta.rotulo}
                </a>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
