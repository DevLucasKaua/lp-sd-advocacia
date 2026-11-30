import type { DadosDe } from "@/conteudo/schema";
import { Aspas } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Painel } from "../ui/Painel";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/**
 * A origem não tinha relatos; entram nos mesmos cartões de vidro das frentes.
 * Sem nota, sem estrelas e sem total: o Provimento 205/2021 da OAB trata
 * avaliação exposta como mercantilização.
 */
export function Depoimentos({ id, dados }: Props) {
  return (
    <Secao id={id} variante="faixa">
      <Reveal>
        <Titulo id={id} className="max-w-2xl">
          {dados.titulo}
        </Titulo>
      </Reveal>
      <RevealGroup
        como="ul"
        className="mt-12 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-2 xl:grid-cols-3"
        intervalo={0.08}
      >
        {dados.itens.map((item) => (
          <RevealItem key={item.autor + item.texto.slice(0, 20)} como="li">
            <Painel estatico como="article" className="flex h-full flex-col p-6 sm:p-7">
              <Aspas className="size-6 text-line-2" />
              <blockquote className="mt-5 grow font-display text-lg leading-relaxed text-hi">
                {item.texto}
              </blockquote>
              <footer className="mt-6 border-t border-line pt-5">
                <p className="micro text-hi">{item.autor}</p>
                {item.contexto ? (
                  <p className="mt-1.5 text-small font-light text-low">{item.contexto}</p>
                ) : null}
              </footer>
            </Painel>
          </RevealItem>
        ))}
      </RevealGroup>
    </Secao>
  );
}
