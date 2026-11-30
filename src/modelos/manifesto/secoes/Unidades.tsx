import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { SetaDiagonal } from "@/ui/Icones";
import { RevealGroup, RevealItem } from "@/ui/Reveal";
import { Palavras } from "../ui/Palavras";

type Props = { id: string; dados: DadosDe<"unidades"> };

/** Endereços como letreiros: a cidade na display, o endereço e o mapa ao lado. */
export function Unidades({ id, dados }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative border-t border-line bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
          <span aria-hidden />
          <div>
            <h2 id={`${id}-titulo`} className="mf-titulo text-[clamp(2.2rem,1rem+3.6vw,4.8rem)]">
              <Palavras texto={dados.titulo} />
            </h2>
            {dados.apoio ? <p className="mt-6 max-w-[52ch] text-mid">{dados.apoio}</p> : null}
          </div>
        </div>
        <RevealGroup como="ul" className="mt-14 border-b border-line" intervalo={0.07}>
          {dados.unidades.map((u) => (
            <RevealItem
              key={u.cidade + u.endereco}
              como="li"
              className="mf-fio grid gap-4 border-t border-line py-8 lg:grid-cols-[1fr_1.3fr_auto] lg:items-center"
            >
              <span className="mf-display text-[clamp(2.2rem,1.4rem+2.6vw,4.2rem)] text-hi">
                {u.cidade}
                <span className="mf-enfase">/{u.uf}</span>
              </span>
              <address className="text-mid not-italic">{u.endereco}</address>
              <a
                href={urlMapa(u.consultaMapa)}
                target="_blank"
                rel="noopener noreferrer"
                className="mf-tecnico inline-flex min-h-11 items-center gap-3 self-start text-hi lg:self-center"
              >
                Abrir no mapa
                <SetaDiagonal className="size-3" />
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
