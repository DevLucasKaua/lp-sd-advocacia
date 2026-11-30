import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Etiqueta } from "../ui/Etiqueta";
import { rotuloDaSecao } from "../ui/rotulo";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

/**
 * Diferenciais em cartões quase brancos com o selo numerado cheio da origem
 * ("01") e o link de conversa em Prata caixa alta.
 */
export function Diferenciais({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="bg-canvas py-24">
      <Reveal className="gutter text-center">
        <Etiqueta>{rotuloDaSecao(id, "Diferenciais")}</Etiqueta>
        <h2 id={`${id}-titulo`} className="mx-auto mt-7 max-w-[24ch] text-h2 text-hi">
          {dados.titulo}
        </h2>
      </Reveal>
      <RevealGroup
        como="ul"
        className={`gutter mx-auto mt-14 grid max-w-[1180px] grid-cols-1 gap-4 ${
          dados.itens.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
        }`}
      >
        {dados.itens.map((item, i) => (
          <RevealItem
            key={item.rotulo}
            como="li"
            className="flex flex-col rounded-lg border border-line/70 bg-panel p-8 shadow-[0_10px_25px_-20px_rgba(0,0,0,0.35)]"
          >
            <span className="self-start rounded-md bg-(--kb-destaque) px-4 py-1.5 font-display text-[0.8rem] tracking-[0.12em] text-white">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-6 text-h3 text-hi">{item.rotulo}</h3>
            <p className="mt-4 flex-1 text-body text-mid">{item.descricao}</p>
            <a
              href={linkDoCta(item.cta)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center self-start font-display text-[0.8rem] tracking-[0.16em] text-(--kb-destaque) uppercase transition-colors hover:text-(--kb-destaque-escuro)"
            >
              {item.cta.rotulo}
              <span aria-hidden className="ml-2">
                →
              </span>
            </a>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
