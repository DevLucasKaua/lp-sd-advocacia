import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Cartao } from "@/ui/Cartao";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { ICONES_CICLO } from "../ui/Icones";
import { Pilula } from "../ui/Pilula";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"frentes"> };

/** Título centrado e cartões brancos com ícone em círculo, um por frente. */
export function Frentes({ id, dados }: Props) {
  const colunas = dados.itens.length === 4 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <Secao id={id}>
      <Reveal>
        <Titulo id={`${id}-titulo`} centrado>
          {dados.titulo}
        </Titulo>
      </Reveal>
      <RevealGroup como="ul" className={`mt-12 grid gap-6 md:mt-14 ${colunas}`} intervalo={0.06}>
        {dados.itens.map((item, indice) => {
          const Icone = ICONES_CICLO[indice % ICONES_CICLO.length];
          return (
            <RevealItem key={item.rotulo} como="li">
              <Cartao
                estatico
                como="article"
                className="nd-cartao flex h-full flex-col transition-[transform,border-color] duration-300 ease-dvsy hover:-translate-y-0.5 hover:border-line-2"
              >
                <span className="grid size-12 place-items-center rounded-full bg-carbon text-mid">
                  <Icone className="size-5" />
                </span>
                <h3 className="mt-6 font-display text-h3 text-hi">{item.rotulo}</h3>
                <p className="mt-3 max-w-[56ch] grow text-body text-mid">{item.descricao}</p>
                <Pilula href={linkDoCta(item.cta)} variante="link" className="mt-6 self-start">
                  {item.cta.rotulo}
                </Pilula>
              </Cartao>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Secao>
  );
}
