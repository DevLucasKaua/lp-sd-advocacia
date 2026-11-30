import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Cabeca } from "../ui/Cabeca";
import { Lote } from "../ui/Lote";
import type { NomeLote } from "../ui/lotes";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { Rotulo } from "../ui/Rotulo";
import { Seta } from "../ui/Seta";
import { classeSecao, estrada, miolo } from "../ui/estilos";

type Props = { id: string; dados: DadosDe<"frentes"> };

type Peca = { cor: NomeLote; grade: string };

/**
 * O mosaico por quantidade de frentes: largura de cada lote na grade de 12
 * colunas (desktop) e a cor, escolhida para nenhum lote encostar noutro da
 * mesma cor, nem ao lado nem embaixo. Larguras desiguais por fileira, como
 * talhões de um mapa.
 */
const MOSAICOS: Record<number, Peca[]> = {
  // três: o primeiro lote ocupa duas fileiras e os outros dois empilham ao
  // lado (nenhum fica sozinho na largura toda)
  3: [
    { cor: "terra", grade: "md:col-span-2 lg:col-span-7 lg:row-span-2" },
    { cor: "barro", grade: "lg:col-span-5" },
    { cor: "cerrado", grade: "lg:col-span-5" },
  ],
  4: [
    { cor: "terra", grade: "lg:col-span-7" },
    { cor: "barro", grade: "lg:col-span-5" },
    { cor: "palha", grade: "lg:col-span-5" },
    { cor: "cerrado", grade: "lg:col-span-7" },
  ],
  // cinco: o primeiro em duas fileiras, dois empilhados ao lado e dois
  // dividindo a última fileira (no tablet, o primeiro na largura toda)
  5: [
    { cor: "terra", grade: "md:col-span-2 lg:col-span-7 lg:row-span-2" },
    { cor: "barro", grade: "lg:col-span-5" },
    { cor: "cerrado", grade: "lg:col-span-5" },
    { cor: "palha", grade: "lg:col-span-5" },
    { cor: "grafite", grade: "lg:col-span-7" },
  ],
  6: [
    { cor: "terra", grade: "lg:col-span-7" },
    { cor: "barro", grade: "lg:col-span-5" },
    { cor: "palha", grade: "lg:col-span-4" },
    { cor: "cerrado", grade: "lg:col-span-8" },
    { cor: "grafite", grade: "lg:col-span-6" },
    { cor: "terra", grade: "lg:col-span-6" },
  ],
};

/** Ângulo dos sulcos de cada lote, para talhões vizinhos não repetirem. */
const SULCOS = [90, 0, 34, -34, 62, 118];

/**
 * Frentes como um mosaico de lotes de cor chapada: a cor é o que distingue
 * uma área da outra, não a foto. Cada lote tem o nome da área grande em
 * Fraunces, a descrição e o próximo passo; o lote inteiro é clicável (o
 * link se estica sobre ele), escurece 6% no hover e a seta avança.
 */
export function Frentes({ id, dados }: Props) {
  const mosaico = MOSAICOS[dados.itens.length] ?? MOSAICOS[6];
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={classeSecao}>
      <div className={miolo}>
        <Cabeca
          id={id}
          titulo={dados.titulo}
          eyebrow={dados.eyebrow}
          enfase={dados.enfase}
          introducao={dados.introducao}
        />
        <RevealGroup
          como="ul"
          className={`mt-12 grid md:mt-16 md:grid-cols-2 lg:grid-cols-12 ${estrada}`}
        >
          {dados.itens.map((item, i) => {
            const peca = mosaico[i] ?? mosaico[i % mosaico.length];
            return (
              <RevealItem key={item.rotulo} como="li" className={peca.grade}>
                <Lote
                  cor={peca.cor}
                  sulco={SULCOS[i % SULCOS.length]}
                  como="article"
                  rotulo={`${id}-lote-${i}`}
                  className="ch-lote-acao flex h-full min-h-[19rem] flex-col justify-end gap-10 p-7 md:p-9 lg:min-h-[23rem] lg:p-10"
                >
                  <Rotulo texto={item.etiqueta} className="mb-auto" />
                  <div>
                    <h3
                      id={`${id}-lote-${i}`}
                      className="max-w-[16ch] text-[clamp(1.75rem,1.3rem+1.4vw,2.6rem)] leading-[1.02] text-hi"
                    >
                      {item.rotulo}
                    </h3>
                    <p className="mt-4 max-w-[46ch] text-body text-mid">{item.descricao}</p>
                    <a
                      href={linkDoCta(item.cta)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex min-h-11 items-center gap-3 font-semibold text-hi after:absolute after:inset-0 after:content-['']"
                    >
                      {item.cta.rotulo}
                      <Seta className="size-4 shrink-0" />
                    </a>
                  </div>
                </Lote>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
