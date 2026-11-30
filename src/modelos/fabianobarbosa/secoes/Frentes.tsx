import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { SetaDiagonal } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Painel } from "../ui/Painel";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"frentes"> };

/** As "áreas de atuação" da origem: cartões de vidro em quatro colunas com o índice em serifa. */
export function Frentes({ id, dados }: Props) {
  const colunas = dados.itens.length <= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <Secao id={id}>
      <Reveal>
        <Titulo id={id} className="max-w-2xl">
          {dados.titulo}
        </Titulo>
      </Reveal>
      <RevealGroup
        como="ul"
        className={`mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 ${colunas}`}
        intervalo={0.1}
      >
        {dados.itens.map((item, i) => (
          <RevealItem key={item.rotulo} como="li">
            <Painel como="article" className="flex h-full flex-col p-6 sm:p-7">
              <span
                aria-hidden
                className="mb-5 inline-flex size-12 items-center justify-center rounded-xl border border-hi/10 bg-hi/3 font-display text-lg text-hi"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-h3 text-hi">{item.rotulo}</h3>
              <p className="mt-3 grow text-small font-light text-mid">{item.descricao}</p>
              <a
                href={linkDoCta(item.cta)}
                target="_blank"
                rel="noopener noreferrer"
                className="link-regua mt-6 inline-flex min-h-11 items-center gap-2 self-start text-small text-hi transition-colors duration-300 ease-dvsy"
                style={{ "--regua-offset": "0.5rem" } as React.CSSProperties}
              >
                {item.cta.rotulo}
                <SetaDiagonal className="size-4" />
              </a>
            </Painel>
          </RevealItem>
        ))}
      </RevealGroup>
    </Secao>
  );
}
