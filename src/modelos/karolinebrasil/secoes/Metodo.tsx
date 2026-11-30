import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Figura } from "@/ui/Figura";
import { Reveal } from "@/ui/Reveal";
import { BotaoCta } from "../ui/BotaoCta";
import { Carrossel } from "../ui/Carrossel";
import { Etiqueta } from "../ui/Etiqueta";
import { fotoDoMetodo } from "../ui/fotos";
import { rotuloDaSecao } from "../ui/rotulo";
import { Selo } from "../ui/Selo";

type Props = { id: string; dados: DadosDe<"metodo"> };

/**
 * "Como atuamos" da origem, na faixa escura: cada etapa é um cartão meio
 * texto, meio foto, com o selo no alto, numeral e título na cor de apoio e um
 * recorte circular escuro mordendo a borda entre as metades.
 */
export function Metodo({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="bg-(--kb-banda) pt-8 pb-24 text-(--kb-luz)"
    >
      <Reveal className="gutter text-center">
        <Etiqueta escura>{rotuloDaSecao(id, "Como atuamos")}</Etiqueta>
        <h2 id={`${id}-titulo`} className="mx-auto mt-7 max-w-[24ch] text-h2 text-(--kb-luz)">
          {dados.titulo}
        </h2>
      </Reveal>

      <Reveal className="mt-14">
        <Carrossel rotulo={dados.titulo}>
          {dados.etapas.map((etapa, i) => (
            <li
              key={etapa.titulo}
              className="flex w-[calc(100vw-2.25rem)] shrink-0 snap-center flex-col md:w-[min(76vw,900px)] md:flex-row"
            >
              <div className="relative flex w-full flex-col items-center bg-(--kb-creme-suave) px-6 pt-10 pb-10 md:h-[440px] md:w-1/2 md:px-8 md:pb-0">
                <Selo className="h-10 w-16 text-(--kb-selo)" />
                <div className="flex flex-1 flex-col items-center justify-center pt-6 text-center md:pt-0 md:pb-14">
                  <p className="font-display text-[2rem] leading-none text-(--kb-destaque)">
                    {String(i + 1).padStart(2, "0")}.
                  </p>
                  <h3 className="mt-1 text-h3 text-(--kb-destaque)">{etapa.titulo}</h3>
                  <p className="mt-6 max-w-xs text-body text-(--kb-destaque-escuro)">
                    {etapa.descricao}
                  </p>
                </div>
                <div
                  aria-hidden
                  className="absolute top-1/2 -right-9 hidden size-[76px] -translate-y-1/2 rounded-full bg-(--kb-banda) md:block"
                />
              </div>
              <div className="h-[260px] w-full md:h-[440px] md:w-1/2">
                <Figura imagem={fotoDoMetodo(i)} sizes="(min-width: 768px) 450px, 100vw" alt="" />
              </div>
            </li>
          ))}
        </Carrossel>
      </Reveal>

      <Reveal className="gutter mt-10 flex justify-center">
        <BotaoCta
          href={linkDoCta(dados.cta)}
          className="w-full max-w-sm border border-(--kb-banda-borda) !shadow-none"
        >
          {dados.cta.rotulo}
        </BotaoCta>
      </Reveal>
    </section>
  );
}
