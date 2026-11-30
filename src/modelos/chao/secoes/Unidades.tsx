import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Cabeca } from "../ui/Cabeca";
import { Lote } from "../ui/Lote";
import type { NomeLote } from "../ui/lotes";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { Seta } from "../ui/Seta";
import { classeSecao, estrada, miolo } from "../ui/estilos";

type Props = { id: string; dados: DadosDe<"unidades"> };

const CORES: NomeLote[] = ["barro", "cerrado", "grafite", "palha"];

/**
 * Unidades como lotes num mapa: um bloco por cidade com o endereço e o
 * link do mapa esticado sobre o lote inteiro.
 */
export function Unidades({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={classeSecao}>
      <div className={miolo}>
        <Cabeca id={id} titulo={dados.titulo} introducao={dados.apoio} />
        <RevealGroup
          como="ul"
          className={`mt-12 grid sm:grid-cols-2 md:mt-16 lg:grid-cols-3 ${estrada}`}
        >
          {dados.unidades.map((u, i) => (
            <RevealItem key={u.cidade + u.endereco} como="li">
              <Lote
                cor={CORES[i % CORES.length]}
                como="article"
                rotulo={`${id}-unidade-${i}`}
                className="ch-lote-acao flex h-full min-h-[14rem] flex-col justify-between gap-8 p-7"
              >
                <div>
                  <h3 id={`${id}-unidade-${i}`} className="text-h3 text-hi">
                    {u.cidade}/{u.uf}
                  </h3>
                  <p className="mt-3 text-body text-mid">{u.endereco}</p>
                </div>
                <a
                  href={urlMapa(u.consultaMapa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-3 font-semibold text-hi after:absolute after:inset-0 after:content-['']"
                >
                  Ver no mapa
                  <Seta className="size-4 shrink-0" />
                </a>
              </Lote>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
