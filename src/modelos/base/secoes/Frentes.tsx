import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Cartao } from "@/ui/Cartao";
import { SetaDiagonal } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { TituloSecao } from "@/ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"frentes"> };

/** Faixa de cartões logo abaixo do hero, um por frente de atuação. */
export function Frentes({ id, dados }: Props) {
  const colunas = dados.itens.length <= 4 ? "xl:grid-cols-4" : "xl:grid-cols-3";
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
        </Reveal>
        <RevealGroup como="ul" className={`mt-10 grid gap-3 sm:grid-cols-2 ${colunas}`}>
          {dados.itens.map((item) => (
            <RevealItem key={item.rotulo} como="li">
              <Cartao como="article" className="flex h-full flex-col p-6 sm:p-7">
                <h3 className="micro text-hi">{item.rotulo}</h3>
                <p className="mt-4 grow text-small text-mid">{item.descricao}</p>
                <a
                  href={linkDoCta(item.cta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-regua mt-7 inline-flex min-h-11 items-center gap-2 self-start micro text-hi"
                  style={{ "--regua-offset": "0.5rem" } as React.CSSProperties}
                >
                  {item.cta.rotulo}
                  <SetaDiagonal className="size-4" />
                </a>
              </Cartao>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
