import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Etiqueta } from "../ui/Etiqueta";
import { Capelo } from "../ui/Icones";
import { rotuloDaSecao } from "../ui/rotulo";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/**
 * "Formação de excelência" da origem, na faixa escura: cartões creme com
 * ícone num círculo, numeral pequeno e título em Prata. O primeiro cartão
 * desce duas linhas quando isso fecha a grade, como o bento da origem.
 */
export function Credenciais({ id, dados }: Props) {
  // colunas e cartão alto escolhidos para a grade fechar sem buraco
  const n = dados.itens.length;
  const tres = n % 3 !== 1 && n > 2;
  const alto = n % 3 === 2 && n > 2 ? "lg:row-span-2" : n % 3 === 1 && n > 4 ? "md:row-span-2" : "";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="bg-(--kb-banda) pt-12 pb-24 text-(--kb-luz)"
    >
      <Reveal className="gutter text-center">
        <Etiqueta escura>{rotuloDaSecao(id, "Formação")}</Etiqueta>
        <h2 id={`${id}-titulo`} className="mx-auto mt-6 max-w-[24ch] text-h2 text-(--kb-luz)">
          {dados.titulo}
        </h2>
      </Reveal>

      <RevealGroup
        como="ul"
        className={`gutter mx-auto mt-12 grid max-w-[1240px] grid-cols-1 gap-4 ${
          tres ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"
        }`}
      >
        {dados.itens.map((item, i) => (
          <RevealItem
            key={item.rotulo}
            como="li"
            className={`flex flex-col rounded-2xl bg-(--kb-creme-suave) p-7 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.45)] transition-transform duration-300 motion-safe:hover:-translate-y-1 md:p-8 ${
              i === 0 ? alto : ""
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-(--kb-creme-tinta) text-(--kb-destaque)">
                <Capelo className="size-6" />
              </span>
              <div>
                <p className="font-display text-[0.85rem] leading-none text-(--kb-destaque)">
                  {String(i + 1).padStart(2, "0")}.
                </p>
                <h3 className="mt-1.5 text-[1.4rem] leading-tight text-hi">{item.rotulo}</h3>
              </div>
            </div>
            {item.detalhe ? (
              <p className="mt-6 border-t border-line/70 pt-6 text-body text-mid">{item.detalhe}</p>
            ) : null}
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
