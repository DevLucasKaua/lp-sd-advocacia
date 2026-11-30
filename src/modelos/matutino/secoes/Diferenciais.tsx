import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { SetaDiagonal } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

/**
 * Três pilares em colunas de fio fino. Ao passar o ponteiro, a coluna ganha
 * um véu prateado que sobe de baixo e o link vai para a frente.
 */
export function Diferenciais({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "Diferenciais");
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <Rotulo numero={numero}>{rotulo}</Rotulo>
        </Reveal>
        <h2 id={`${id}-titulo`} className="mt-7 max-w-[20ch] font-display text-h2 text-hi">
          <Palavras texto={dados.titulo} />
        </h2>

        <RevealGroup
          como="ul"
          className="mt-16 grid border-t border-line md:grid-cols-3 md:divide-x md:divide-line"
          intervalo={0.12}
        >
          {dados.itens.map((item, i) => (
            <RevealItem como="li" key={item.rotulo} className="border-b border-line md:border-b-0">
              <article className="group relative isolate flex h-full flex-col gap-8 overflow-hidden px-1 py-10 md:px-8 md:py-12 md:first:pl-0">
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 translate-y-full bg-[linear-gradient(180deg,transparent,rgb(241_239_234/0.06))] transition-transform duration-700 ease-dvsy group-hover:translate-y-0"
                />
                <span aria-hidden className="mt-prata font-display text-[3.5rem] leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-[1.6rem] leading-tight text-hi">
                    {item.rotulo}
                  </h3>
                  <p className="mt-4 text-mid">{item.descricao}</p>
                </div>
                <a
                  href={linkDoCta(item.cta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="micro inline-flex min-h-11 items-center gap-3 text-hi"
                >
                  <span
                    className="link-regua"
                    style={{ "--regua-offset": "-0.45rem" } as React.CSSProperties}
                  >
                    {item.cta.rotulo}
                  </span>
                  <SetaDiagonal className="size-3 transition-transform duration-500 ease-dvsy group-hover:rotate-45" />
                </a>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
