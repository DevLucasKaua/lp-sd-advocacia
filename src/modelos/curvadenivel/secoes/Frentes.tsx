import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { CabecaSecao } from "../ui/CabecaSecao";
import { sementeDe } from "../ui/indice";
import { Pictograma, pictogramasDe } from "../ui/Pictograma";
import { Relevo } from "../ui/Relevo";
import { RevealGroup, RevealItem } from "../ui/Revela";
import { Seta } from "../ui/Seta";

type Props = { id: string; dados: DadosDe<"frentes"> };

/** Colunas no desktop: quatro frentes ficam em 2×2; o resto em três colunas. */
const colunasLg = (n: number) => (n === 4 ? 2 : 3);

/** Referência de quadrícula da carta: coluna em letra, linha em número (A1, B1…). */
const referencia = (i: number, colunas: number) =>
  `${String.fromCharCode(65 + (i % colunas))}${Math.floor(i / colunas) + 1}`;

/**
 * Frentes como as quadrículas de uma carta: grade de fios finos, cada
 * célula com o pictograma de levantamento da área (lote, gleba, poligonal,
 * prédio, nascente, documento; escolhido pelo texto da frente, com o marco
 * de reserva), a referência da quadrícula em mono, título, descrição e o
 * próximo passo. Nenhuma foto: o desenho sustenta o card. Quadrícula que
 * sobra na última fileira recebe um recorte do relevo, e a grade fecha.
 */
export function Frentes({ id, dados }: Props) {
  const n = dados.itens.length;
  const lg = colunasLg(n);
  const sobraLg = (lg - (n % lg)) % lg;
  const sobraMd = n % 2;
  const gradeLg = lg === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3";
  const pictos = pictogramasDe(dados.itens);
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <CabecaSecao
          id={id}
          titulo={dados.titulo}
          eyebrow={dados.eyebrow}
          enfase={dados.enfase}
          reserva="Atuação"
          introducao={dados.introducao}
        />

        <RevealGroup
          como="ul"
          className={`cn-quadricula mt-14 grid md:mt-20 md:grid-cols-2 ${gradeLg}`}
        >
          {dados.itens.map((item, i) => (
            <RevealItem key={item.rotulo} como="li" className="cn-ficha group">
              <article
                aria-labelledby={`${id}-frente-${i}`}
                className="flex h-full flex-col p-6 sm:p-8 lg:p-10"
                data-abre
              >
                <div className="flex items-start justify-between gap-4">
                  <Pictograma tipo={pictos[i]} className="size-16 text-hi lg:size-20" />
                  <span aria-hidden className="cn-mono text-low">
                    <span className="lg:hidden">{referencia(i, 2)}</span>
                    <span className="hidden lg:inline">{referencia(i, lg)}</span>
                  </span>
                </div>
                {item.etiqueta ? (
                  <p className="cn-mono cn-apoio mt-10 lg:mt-14">{item.etiqueta}</p>
                ) : null}
                <h3
                  id={`${id}-frente-${i}`}
                  className={`text-h3 text-hi ${item.etiqueta ? "mt-2" : "mt-10 lg:mt-14"}`}
                >
                  {item.rotulo}
                </h3>
                <p className="mt-3 grow text-body text-mid">{item.descricao}</p>
                <a
                  href={linkDoCta(item.cta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-11 items-center gap-3 self-start text-[1rem] font-semibold text-hi underline decoration-line-2 underline-offset-[0.3em] transition-[text-decoration-color] duration-300 ease-dvsy hover:decoration-current"
                >
                  {item.cta.rotulo}
                  <Seta className="cn-seta size-4 shrink-0" />
                </a>
              </article>
            </RevealItem>
          ))}
          {/* quadrículas que sobram: relevo no lugar do vazio */}
          {Array.from({ length: Math.max(sobraLg, sobraMd) }, (_, k) => {
            const visivel = `${k < sobraMd ? "md:block" : "md:hidden"} ${
              k < sobraLg ? "lg:block" : "lg:hidden"
            }`;
            return (
              <li key={`sobra-${k}`} aria-hidden className={`relative hidden min-h-64 ${visivel}`}>
                <Relevo
                  semente={sementeDe(`${id}-sobra-${k}`)}
                  proporcao={1.2}
                  linhas={7}
                  elevacoes={3}
                  malha={36}
                  faixaDestaque={{ x0: 0.2, x1: 0.8, y0: 0.2, y1: 0.8 }}
                  className="absolute inset-0 h-full w-full"
                />
              </li>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
