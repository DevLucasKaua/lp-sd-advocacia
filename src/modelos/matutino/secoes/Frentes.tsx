import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { SetaDiagonal } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"frentes"> };

/**
 * Título preso à esquerda enquanto as frentes passam à direita como linhas
 * de índice: numeral em prata, nome grande, texto e o link do WhatsApp. O fio
 * de cima de cada linha enche de prata ao passar o ponteiro.
 */
export function Frentes({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "Atuação");
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Rotulo numero={numero}>{rotulo}</Rotulo>
          </Reveal>
          <h2 id={`${id}-titulo`} className="mt-7 font-display text-h2 text-hi">
            <Palavras texto={dados.titulo} />
          </h2>
        </div>

        <RevealGroup como="ol" className="border-b border-line" intervalo={0.12}>
          {dados.itens.map((item, i) => (
            <RevealItem como="li" key={item.rotulo}>
              <article className="mt-fio group grid gap-5 border-t border-line py-10 sm:grid-cols-[5rem_1fr] sm:py-12">
                <span
                  aria-hidden
                  className="mt-prata font-display text-[2.6rem] leading-none tracking-tight"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] leading-tight text-hi transition-transform duration-700 ease-dvsy group-hover:translate-x-2">
                    {item.rotulo}
                  </h3>
                  <p className="mt-4 max-w-[52ch] text-mid">{item.descricao}</p>
                  <a
                    href={linkDoCta(item.cta)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="micro mt-6 inline-flex min-h-11 items-center gap-3 text-hi"
                  >
                    <span
                      className="link-regua"
                      style={{ "--regua-offset": "-0.45rem" } as React.CSSProperties}
                    >
                      {item.cta.rotulo}
                    </span>
                    <span className="grid size-8 place-items-center rounded-full border border-line-2 transition-all duration-500 ease-dvsy group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                      <SetaDiagonal className="size-3" />
                    </span>
                  </a>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
