import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Mapa } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Etiqueta } from "../ui/Etiqueta";
import { rotuloDaSecao } from "../ui/rotulo";

type Props = { id: string; dados: DadosDe<"unidades"> };

/** Endereços em cartões quase brancos, cidade em Prata e link do mapa. */
export function Unidades({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="bg-canvas py-24">
      <Reveal className="gutter text-center">
        <Etiqueta>{rotuloDaSecao(id, "Onde estamos")}</Etiqueta>
        <h2 id={`${id}-titulo`} className="mx-auto mt-7 max-w-[24ch] text-h2 text-hi">
          {dados.titulo}
        </h2>
        {dados.apoio ? (
          <p className="mx-auto mt-4 max-w-[52ch] text-body text-mid">{dados.apoio}</p>
        ) : null}
      </Reveal>
      <RevealGroup
        como="ul"
        className="gutter mx-auto mt-12 grid max-w-[1080px] grid-cols-1 gap-4 md:grid-cols-2"
      >
        {dados.unidades.map((u) => (
          <RevealItem
            key={u.cidade + u.endereco}
            como="li"
            className="rounded-lg border border-line/70 bg-panel p-7"
          >
            <h3 className="text-h3 text-hi">
              {u.cidade}/{u.uf}
            </h3>
            <p className="mt-3 text-body text-mid">{u.endereco}</p>
            <a
              href={urlMapa(u.consultaMapa)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 font-display text-[0.8rem] tracking-[0.16em] text-(--kb-destaque) uppercase hover:text-(--kb-destaque-escuro)"
            >
              <Mapa className="size-4" />
              Ver no mapa
            </a>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
