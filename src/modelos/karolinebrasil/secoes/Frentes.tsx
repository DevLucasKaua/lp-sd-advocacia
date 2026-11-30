import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Figura } from "@/ui/Figura";
import { Reveal } from "@/ui/Reveal";
import { CartaoArea } from "../ui/CartaoArea";
import { Etiqueta } from "../ui/Etiqueta";
import { FOTO_AREAS } from "../ui/fotos";
import { rotuloDaSecao } from "../ui/rotulo";
import { Selo } from "../ui/Selo";

type Props = { id: string; dados: DadosDe<"frentes"> };

/**
 * Colunas de cada cartão no grid de três colunas (md+). O primeiro ocupa duas
 * colunas ao lado do cartão de imagem, que desce duas linhas; os dois
 * seguintes fecham a segunda linha; o que sobra divide a largura inteira.
 */
function colunas(indice: number, total: number): string {
  if (indice === 0) return "md:col-span-2";
  if (indice <= 2) return "";
  const resto = total - 3;
  if (resto === 1) return "md:col-span-3";
  if (resto === 2) return indice === 3 ? "md:col-span-2" : "";
  return "";
}

/**
 * "Áreas de atuação" da origem: divisor com o selo no meio, etiqueta, título
 * centrado e um bento de cartões que abrem, com a cena do hero num cartão de
 * imagem com véu do acento.
 */
export function Frentes({ id, dados }: Props) {
  const { itens } = dados;
  const cartao = (i: number) => (
    <Reveal key={itens[i].rotulo} className={`h-full ${colunas(i, itens.length)}`}>
      <CartaoArea
        titulo={itens[i].rotulo}
        descricao={itens[i].descricao}
        href={linkDoCta(itens[i].cta)}
        rotuloCta={itens[i].cta.rotulo}
        larga={colunas(i, itens.length) === "md:col-span-3"}
      />
    </Reveal>
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative overflow-hidden bg-canvas pt-16 pb-24 md:pt-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -right-52 size-[620px] rounded-full border border-line/60"
      />

      <div aria-hidden className="gutter mx-auto flex max-w-[1180px] items-center gap-6">
        <span className="h-px flex-1 bg-line" />
        <Selo className="h-14 w-22 shrink-0 text-(--kb-selo)" />
        <span className="h-px flex-1 bg-line" />
      </div>

      <Reveal className="gutter mt-16 text-center md:mt-20">
        <Etiqueta>{rotuloDaSecao(id, "Áreas de atuação")}</Etiqueta>
        <h2 id={`${id}-titulo`} className="mx-auto mt-7 max-w-[24ch] text-h2 text-hi">
          {dados.titulo}
        </h2>
      </Reveal>

      <div className="gutter mx-auto mt-14 grid max-w-[1180px] grid-cols-1 gap-4 md:grid-cols-3">
        {cartao(0)}
        <Reveal className="min-h-[260px] md:row-span-2 md:min-h-[440px]">
          <div className="relative h-full min-h-[260px] overflow-hidden rounded-lg border border-line/60">
            <div className="absolute inset-0">
              <Figura imagem={FOTO_AREAS} sizes="(min-width: 768px) 33vw, 100vw" />
            </div>
            <div
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-(--kb-banda)/75 via-(--kb-banda)/15 to-transparent"
            />
          </div>
        </Reveal>
        {itens.slice(1).map((_, i) => cartao(i + 1))}
      </div>
    </section>
  );
}
