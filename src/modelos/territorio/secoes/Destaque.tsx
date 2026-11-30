import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { WhatsApp } from "@/ui/Icones";
import { Reveal } from "../ui/Revela";
import { Botao } from "../ui/Botao";
import { ComEnfase } from "../ui/Enfase";
import { Ficha, type LinhaFicha } from "../ui/Ficha";
import { FotoClip } from "../ui/FotoClip";
import { Rotulo } from "../ui/Rotulo";
import { apoiosDasFrentes } from "./Frentes";

type Props = { id: string; dados: DadosDe<"destaque"> };

/**
 * A pontuação da página: a única faixa invertida (a faixa escura da marca
 * nos temas claros, papel no noturno), com a frase em corpo grande e uma
 * ficha com o que o conteúdo trouxer (chamada, fatos). Se sobrar uma foto
 * de apoio depois das fichas de área, ela entra em 16:9 abrindo de lado.
 */
export function Destaque({ id, dados }: Props) {
  const usadas = apoiosDasFrentes();
  const sobra = conteudo.imagens.apoio[usadas];
  const linhas: LinhaFicha[] = [
    ...(dados.chamada ? [{ chave: dados.chamada.kicker, valor: dados.chamada.valor }] : []),
    ...(dados.fatos ?? []).map((f, i) => ({ chave: f.rotulo ?? `Dado ${i + 1}`, valor: f.valor })),
  ];
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-inverso
      className="gutter py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-12 lg:col-span-9">
          <Rotulo texto={`${conteudo.escritorio.nomeCurto} · ${OAB}`} />
          <h2
            id={`${id}-titulo`}
            className="mt-10 max-w-[22ch] text-[length:var(--tr-text-frase)] leading-[1.02] tracking-[-0.04em] text-hi md:mt-14"
          >
            <ComEnfase texto={dados.frase} enfase={dados.enfase} />
          </h2>
        </Reveal>
        <Reveal
          atraso={0.1}
          className="md:col-span-7 md:col-start-6 md:row-start-2 lg:col-span-5 lg:col-start-8"
        >
          {dados.apoio ? <p className="text-lead text-mid">{dados.apoio}</p> : null}
          {linhas.length ? <Ficha className="mt-8" linhas={linhas} /> : null}
          <Botao
            href={linkDoCta(dados.cta)}
            icone={<WhatsApp className="size-4" />}
            className="mt-10"
          >
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
        {sobra ? (
          <FotoClip
            imagem={sobra}
            sizes="(min-width: 768px) 66vw, 100vw"
            proporcao="aspect-[16/9]"
            direcao="lado"
            className="md:col-span-5 md:col-start-1 md:row-start-2 lg:col-span-6"
          />
        ) : null}
      </div>
    </section>
  );
}
