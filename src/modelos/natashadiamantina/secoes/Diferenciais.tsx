import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Cartao } from "@/ui/Cartao";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { ICONES_CICLO } from "../ui/Icones";
import { Pilula } from "../ui/Pilula";
import { Secao } from "../ui/Secao";
import { comItalico, Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

/**
 * O primeiro diferencial ocupa a linha inteira num cartão cinza; os demais
 * vêm em cartões brancos de duas colunas com ícone em círculo.
 */
export function Diferenciais({ id, dados }: Props) {
  const [central, ...demais] = dados.itens;
  return (
    <Secao id={id}>
      <Reveal>
        <Titulo id={`${id}-titulo`} centrado>
          {dados.titulo}
        </Titulo>
      </Reveal>
      <RevealGroup
        className="mt-12 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-2"
        intervalo={0.06}
      >
        <RevealItem className="md:col-span-2">
          <article className="nd-cartao flex flex-col bg-carbon">
            <h3 className="max-w-[40ch] font-display text-h3 text-hi">
              {comItalico(central.rotulo)}
            </h3>
            <p className="mt-4 max-w-[68ch] text-body text-mid">{central.descricao}</p>
            <Pilula href={linkDoCta(central.cta)} variante="link" className="mt-6 self-start">
              {central.cta.rotulo}
            </Pilula>
          </article>
        </RevealItem>
        {demais.map((item, indice) => {
          const Icone = ICONES_CICLO[indice % ICONES_CICLO.length];
          return (
            <RevealItem key={item.rotulo}>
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
