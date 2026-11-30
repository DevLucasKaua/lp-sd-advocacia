import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "../ui/Revela";
import { CabecaSecao } from "../ui/CabecaSecao";
import { Ficha } from "../ui/Ficha";
import { FotoClip } from "../ui/FotoClip";
import { doisDigitos } from "../ui/indice";
import { Rotulo } from "../ui/Rotulo";
import { Seta } from "../ui/Seta";

type Props = { id: string; dados: DadosDe<"frentes"> };

/**
 * Posição na grade de 12 colunas e proporção fixa de cada ficha, pela ordem:
 * a assimetria é sistematizada (3:4, 4:3, 16:9 sempre no mesmo lugar), como
 * nos índices de projeto dos escritórios de arquitetura. Fileiras:
 * [4:3 larga | 3:4 deslocada], [16:9 centrada], [3:4 | 4:3], [16:9].
 */
const POSICOES = [
  { grade: "md:col-span-7", proporcao: "aspect-[4/3]", sizes: "(min-width: 768px) 58vw, 100vw" },
  {
    grade: "md:col-span-4 md:col-start-9 md:mt-40",
    proporcao: "aspect-[3/4]",
    sizes: "(min-width: 768px) 33vw, 100vw",
  },
  {
    grade: "md:col-span-8 md:col-start-3",
    proporcao: "aspect-[16/9]",
    sizes: "(min-width: 768px) 66vw, 100vw",
  },
  {
    grade: "md:col-span-4 md:col-start-1",
    proporcao: "aspect-[3/4]",
    sizes: "(min-width: 768px) 33vw, 100vw",
  },
  {
    grade: "md:col-span-6 md:col-start-7 md:mt-28",
    proporcao: "aspect-[4/3]",
    sizes: "(min-width: 768px) 50vw, 100vw",
  },
  {
    grade: "md:col-span-8 md:col-start-2",
    proporcao: "aspect-[16/9]",
    sizes: "(min-width: 768px) 66vw, 100vw",
  },
] as const;

const ULTIMA_DE_QUATRO = {
  grade: "md:col-span-6 md:col-start-7",
  proporcao: "aspect-[4/3]",
  sizes: "(min-width: 768px) 50vw, 100vw",
} as const;

/**
 * Áreas como fichas de projeto: foto em proporção fixa por posição, rótulo
 * //01, título e uma tabela chave-valor curta com o próximo passo. Cada
 * ficha usa a foto de `imagens.apoio` na mesma ordem (fotoPorFrente); sem
 * foto para a posição, a ficha vira uma prancha quadriculada com o número
 * grande, na mesma proporção, e a grade não perde o ritmo.
 */
/**
 * Quantas fotos de apoio as seções de frentes anteriores a esta já usaram.
 * F23 (fábrica, job 786): com duas seções de frentes (Agrário e
 * Imobiliário), as duas começavam em `apoio[0]` e os cards de imobiliário
 * repetiam as fotos de agrário. Agora as fotos seguem a ordem da página.
 */
export function apoiosAntesDe(
  id: string,
  secoes: readonly { id?: string; tipo: string; dados?: unknown }[] = conteudo.secoes,
): number {
  let usadas = 0;
  for (const s of secoes) {
    if (s.id === id) return usadas;
    if (s.tipo === "frentes") usadas += ((s.dados as { itens?: unknown[] })?.itens ?? []).length;
  }
  return 0;
}

/** Total de cards em todas as seções de frentes (o Destaque usa a foto que sobrar). */
export function apoiosDasFrentes(
  secoes: readonly { tipo: string; dados?: unknown }[] = conteudo.secoes,
): number {
  return secoes
    .filter((s) => s.tipo === "frentes")
    .reduce((n, s) => n + ((s.dados as { itens?: unknown[] })?.itens ?? []).length, 0);
}

export function Frentes({ id, dados }: Props) {
  const total = doisDigitos(dados.itens.length);
  const inicio = apoiosAntesDe(id);
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-20 md:py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <CabecaSecao
          id={id}
          titulo={dados.titulo}
          eyebrow={dados.eyebrow}
          enfase={dados.enfase}
          reserva="Atuação"
          introducao={dados.introducao}
        />

        <ul className="mt-16 grid gap-x-8 gap-y-20 md:mt-24 md:grid-cols-12 md:items-start md:gap-y-28">
          {dados.itens.map((item, i) => {
            // com quatro fichas a última fica sozinha na fileira: vai para a
            // direita em 4:3, e a grade fecha em diagonal
            const pos =
              dados.itens.length === 4 && i === 3
                ? ULTIMA_DE_QUATRO
                : POSICOES[i % POSICOES.length];
            const foto = conteudo.imagens.apoio[inicio + i];
            const numero = doisDigitos(i + 1);
            return (
              <li key={item.rotulo} className={`group ${pos.grade}`}>
                <article aria-labelledby={`${id}-ficha-${i}`}>
                  {foto ? (
                    <FotoClip
                      imagem={foto}
                      sizes={pos.sizes}
                      proporcao={pos.proporcao}
                      direcao={i % 2 === 0 ? "sobe" : "lado"}
                      legenda={
                        <>
                          <span>Fig. {doisDigitos(inicio + i + 2)}</span>
                          <span>
                            {numero} / {total}
                          </span>
                        </>
                      }
                    />
                  ) : (
                    <Reveal>
                      <div
                        aria-hidden
                        className={`tr-prancha relative flex items-end justify-between p-5 ${pos.proporcao}`}
                      >
                        <span className="tr-num text-numero leading-none font-medium tracking-[-0.04em] text-hi">
                          {numero}
                        </span>
                        <span className="tr-mono text-low">
                          {numero} / {total}
                        </span>
                      </div>
                    </Reveal>
                  )}

                  <Reveal className="mt-6 md:pr-6">
                    <Rotulo numero={numero} texto={item.etiqueta} />
                    <h3 id={`${id}-ficha-${i}`} className="mt-3 text-h3 text-hi">
                      {item.rotulo}
                    </h3>
                    <p className="mt-3 max-w-[52ch] text-body text-mid">{item.descricao}</p>
                    <Ficha
                      className="mt-6"
                      linhas={[
                        { chave: "Ficha", valor: `${numero} de ${total}` },
                        {
                          chave: "Próximo passo",
                          valor: (
                            <a
                              href={linkDoCta(item.cta)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="-my-2 inline-flex min-h-11 items-center gap-3 text-hi underline decoration-line-2 underline-offset-[0.3em] transition-[text-decoration-color] duration-300 ease-dvsy hover:decoration-current"
                            >
                              {item.cta.rotulo}
                              <Seta className="tr-seta size-4 shrink-0" />
                            </a>
                          ),
                        },
                      ]}
                    />
                  </Reveal>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
