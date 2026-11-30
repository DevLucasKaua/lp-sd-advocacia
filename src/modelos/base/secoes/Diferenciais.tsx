import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Cartao } from "@/ui/Cartao";
import { Figura } from "@/ui/Figura";
import { SetaDiagonal } from "@/ui/Icones";
import { Parallax } from "@/ui/Parallax";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { TituloSecao } from "@/ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

/** Grade de cartões; com imagem de apoio, ela ocupa a primeira coluna. */
export function Diferenciais({ id, dados }: Props) {
  const apoio = conteudo.imagens.apoio[0];
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
        </Reveal>
        <RevealGroup
          className={`mt-10 grid gap-3 ${apoio ? "lg:grid-cols-[1fr_1.2fr]" : "sm:grid-cols-2"}`}
          intervalo={0.09}
        >
          {apoio ? (
            <RevealItem como="figure" className="relative min-h-[22rem] lg:min-h-0">
              <Parallax
                amplitude={5}
                className="absolute inset-0 overflow-hidden rounded-cartao border border-line"
              >
                <Figura imagem={apoio} sizes="(min-width: 1024px) 44vw, 100vw" />
              </Parallax>
            </RevealItem>
          ) : null}
          <div className={`grid gap-3 ${apoio ? "" : "contents"}`}>
            {dados.itens.map((item) => (
              <RevealItem key={item.rotulo}>
                <Cartao como="article" className="flex h-full flex-col p-6 sm:p-8">
                  <h3 className="micro text-hi">{item.rotulo}</h3>
                  <p className="mt-4 grow max-w-[62ch] text-small text-mid">{item.descricao}</p>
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
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
