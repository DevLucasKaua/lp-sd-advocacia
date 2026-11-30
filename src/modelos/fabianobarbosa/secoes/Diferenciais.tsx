import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { SetaDiagonal } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

/**
 * A origem não tinha diferenciais; aqui é uma lista em duas colunas aberta
 * por fios, com índice em serifa, para não repetir os cartões das frentes.
 */
export function Diferenciais({ id, dados }: Props) {
  return (
    <Secao id={id}>
      <Reveal>
        <Titulo id={id} className="max-w-2xl">
          {dados.titulo}
        </Titulo>
      </Reveal>
      <RevealGroup
        como="ul"
        className="mt-12 grid gap-x-10 gap-y-8 sm:mt-14 sm:grid-cols-2"
        intervalo={0.1}
      >
        {dados.itens.map((item, i) => (
          <RevealItem key={item.rotulo} como="li" className="border-t border-line pt-6">
            <article className="flex flex-col">
              <span aria-hidden className="font-display text-lg text-low">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-h3 text-hi">{item.rotulo}</h3>
              <p className="mt-3 max-w-[56ch] text-small font-light text-mid">{item.descricao}</p>
              <a
                href={linkDoCta(item.cta)}
                target="_blank"
                rel="noopener noreferrer"
                className="link-regua mt-5 inline-flex min-h-11 items-center gap-2 self-start text-small text-hi transition-colors duration-300 ease-dvsy"
                style={{ "--regua-offset": "0.5rem" } as React.CSSProperties}
              >
                {item.cta.rotulo}
                <SetaDiagonal className="size-4" />
              </a>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </Secao>
  );
}
