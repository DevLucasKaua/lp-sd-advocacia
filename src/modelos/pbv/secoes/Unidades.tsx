import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Mapa } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"unidades"> };

/** Endereços em linhas de fio sobre o papel (a página de origem não tinha unidades). */
export function Unidades({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "Onde estamos");
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter bg-canvas py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <Rotulo numero={numero}>{rotulo}</Rotulo>
        </Reveal>
        <h2
          id={`${id}-titulo`}
          className="mt-7 max-w-[16ch] font-display text-h2 font-light tracking-[-0.02em] text-hi"
        >
          <Palavras texto={dados.titulo} />
        </h2>
        {dados.apoio ? (
          <Reveal>
            <p className="mt-6 max-w-[48ch] text-lead font-light text-mid">{dados.apoio}</p>
          </Reveal>
        ) : null}
        <RevealGroup como="ul" className="mt-12 border-t border-line-2" intervalo={0.06}>
          {dados.unidades.map((u) => (
            <RevealItem key={u.endereco} como="li" className="border-b border-line-2">
              <a
                href={urlMapa(u.consultaMapa)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-16 items-start gap-5 py-6 text-hi"
              >
                <Mapa className="mt-1 size-5 shrink-0" />
                <span>
                  <span className="block font-extrabold uppercase">
                    {u.cidade}/{u.uf}
                  </span>
                  <span className="block font-light text-mid">{u.endereco}</span>
                </span>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
