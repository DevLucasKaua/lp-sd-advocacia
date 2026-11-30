import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Figura } from "@/ui/Figura";
import { WhatsApp } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Pilula } from "../ui/Pilula";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/**
 * "Para quem é" da origem: coluna esquerda fixa com título, foto de apoio e
 * CTA; à direita, a lista numerada de situações em cartões.
 */
export function ParaQuem({ id, dados }: Props) {
  const apoio = conteudo.imagens.apoio[0];
  return (
    <Secao id={id} variante="faixa">
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
          <Titulo id={id}>{dados.titulo}</Titulo>
          {apoio ? (
            <figure className="relative mt-9 overflow-hidden rounded-cartao ring-1 ring-hi/10 sm:mt-10">
              <Figura imagem={apoio} sizes="(min-width: 1024px) 40vw, 100vw" />
              <div
                aria-hidden
                className="absolute inset-0 bg-linear-to-t from-canvas/70 to-transparent"
              />
            </figure>
          ) : null}
          <Pilula
            href={linkDoCta(dados.cta)}
            externo
            icone={<WhatsApp className="size-5" />}
            className="mt-8"
          >
            {dados.cta.rotulo}
          </Pilula>
        </Reveal>

        <RevealGroup como="ul" className="flex flex-col gap-4 lg:col-span-7" intervalo={0.1}>
          {dados.situacoes.map((item, i) => (
            <RevealItem
              key={item.titulo}
              como="li"
              className="flex gap-4 rounded-cartao border border-line bg-hi/2 p-5 transition-[border-color,background-color] duration-500 ease-dvsy hover:border-line-2 hover:bg-hi/4 sm:gap-5 sm:p-6"
            >
              <span
                aria-hidden
                className="min-w-7 shrink-0 pt-0.5 font-display text-lg text-low sm:min-w-8"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <article>
                <h3 className="font-sans text-body font-medium text-hi">{item.titulo}</h3>
                <p className="mt-2 text-small font-light text-mid">{item.apoio}</p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Secao>
  );
}
