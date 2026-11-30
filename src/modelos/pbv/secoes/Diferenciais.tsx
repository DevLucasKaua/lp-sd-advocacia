import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { SetaDiagonal } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Caderno } from "../ui/Caderno";
import { MarcaDagua } from "../ui/MarcaDagua";
import { Oval } from "../ui/Oval";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

/**
 * Grafite com a frase fina em cima e a folha de caderno
 * (espiral, clipe de bronze, borda rasgada). O primeiro diferencial ganha o
 * oval desenhado à mão; os outros vêm em caixas de fio, caixa alta fina com
 * o essencial em negrito.
 */
export function Diferenciais({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "Diferenciais");
  const [primeiro, ...outros] = dados.itens;
  return (
    <section
      id={id}
      data-grafite
      aria-labelledby={`${id}-titulo`}
      className="gutter relative isolate overflow-hidden py-24 sm:py-36"
    >
      <MarcaDagua palavra="cuidado" className="absolute inset-x-0 bottom-0 -z-10 text-hi/5" />
      <div className="mx-auto max-w-[1100px]">
        <div className="text-center">
          <Reveal>
            <Rotulo numero={numero} className="justify-center">
              {rotulo}
            </Rotulo>
          </Reveal>
          <h2
            id={`${id}-titulo`}
            className="mx-auto mt-7 max-w-[16ch] font-display text-h2 font-extralight tracking-[-0.02em] text-hi"
          >
            <Palavras texto={dados.titulo} />
          </h2>
        </div>

        <Reveal className="mt-14 sm:mt-20">
          <Caderno>
            <div className="text-center">
              <h3 className="text-[clamp(1.5rem,1.1rem+1.6vw,2.6rem)] leading-tight font-light text-hi">
                <Oval>{primeiro.rotulo}</Oval>
              </h3>
              <p className="mx-auto mt-8 max-w-[52ch] text-lead font-light text-mid">
                {primeiro.descricao}
              </p>
              <a
                href={linkDoCta(primeiro.cta)}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link mt-5 inline-flex min-h-11 items-center gap-3 text-[0.95rem] font-semibold text-hi"
              >
                <span
                  className="link-regua"
                  style={{ "--regua-offset": "0.35rem" } as React.CSSProperties}
                >
                  {primeiro.cta.rotulo}
                </span>
                <SetaDiagonal className="size-3.5 transition-transform duration-500 ease-dvsy group-hover/link:rotate-45" />
              </a>
            </div>

            <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2" intervalo={0.12}>
              {outros.map((item) => (
                <RevealItem
                  key={item.rotulo}
                  className="flex flex-col border border-line-2 p-7 text-center sm:p-9"
                >
                  <h3 className="text-[1.15rem] leading-snug font-extrabold text-hi uppercase">
                    {item.rotulo}
                  </h3>
                  <p className="mt-4 flex-1 font-light text-mid uppercase [font-size:0.98rem] tracking-[0.02em]">
                    {item.descricao}
                  </p>
                  <a
                    href={linkDoCta(item.cta)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link mt-5 inline-flex min-h-11 items-center justify-center gap-3 self-center text-[0.95rem] font-semibold text-hi"
                  >
                    <span
                      className="link-regua"
                      style={{ "--regua-offset": "0.35rem" } as React.CSSProperties}
                    >
                      {item.cta.rotulo}
                    </span>
                    <SetaDiagonal className="size-3.5 transition-transform duration-500 ease-dvsy group-hover/link:rotate-45" />
                  </a>
                </RevealItem>
              ))}
            </RevealGroup>
          </Caderno>
        </Reveal>
      </div>
    </section>
  );
}
