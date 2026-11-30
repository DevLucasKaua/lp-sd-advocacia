import type { DadosDe } from "@/conteudo/schema";
import { Cartao } from "@/ui/Cartao";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"depoimentos"> };

/**
 * Relatos em cartões brancos, cada um como a citação da origem: fio à
 * esquerda e a frase em serifa itálica. Sem nota e sem estrelas: o
 * Provimento 205/2021 da OAB trata avaliação exposta como mercantilização.
 */
export function Depoimentos({ id, dados }: Props) {
  const colunas = dados.itens.length >= 3 ? "md:grid-cols-2 xl:grid-cols-3" : "md:grid-cols-2";
  return (
    <Secao id={id}>
      <Reveal>
        <Titulo id={`${id}-titulo`} centrado>
          {dados.titulo}
        </Titulo>
      </Reveal>
      <RevealGroup como="ul" className={`mt-12 grid gap-6 md:mt-14 ${colunas}`} intervalo={0.07}>
        {dados.itens.map((item) => (
          <RevealItem key={item.autor + item.texto.slice(0, 20)} como="li">
            <Cartao estatico como="article" className="nd-cartao flex h-full flex-col">
              <blockquote className="grow border-l-2 border-hi pl-5">
                <p className="font-display text-h3 italic text-hi">
                  <span aria-hidden>“</span>
                  {item.texto}
                  <span aria-hidden>”</span>
                </p>
              </blockquote>
              <footer className="mt-5 pl-5">
                <p className="text-small font-medium text-hi">{item.autor}</p>
                {item.contexto ? (
                  <p className="mt-0.5 text-small text-mid">{item.contexto}</p>
                ) : null}
              </footer>
            </Cartao>
          </RevealItem>
        ))}
      </RevealGroup>
    </Secao>
  );
}
