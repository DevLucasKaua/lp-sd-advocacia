import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { WhatsApp } from "@/ui/Icones";
import { Botao } from "../ui/Botao";
import { ComEnfase } from "../ui/Enfase";
import { Lote } from "../ui/Lote";
import { Reveal } from "../ui/Revela";
import { classeSecao, estrada, miolo } from "../ui/estilos";

type Props = { id: string; dados: DadosDe<"destaque"> };

/**
 * A pontuação da página: a primeira foto de apoio sangrando num lote largo
 * e a frase num lote de cerrado ao lado, de novo com a junção reta. Sem
 * foto de apoio, o lote da frase ocupa a largura inteira com os sulcos.
 */
export function Destaque({ id, dados }: Props) {
  const foto = conteudo.imagens.apoio[0];
  const fatos = [
    ...(dados.chamada ? [{ chave: dados.chamada.kicker, valor: dados.chamada.valor }] : []),
    ...(dados.fatos ?? []).map((f, i) => ({ chave: f.rotulo ?? `Dado ${i + 1}`, valor: f.valor })),
  ];
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={classeSecao}>
      <Reveal className={`${miolo} grid lg:grid-cols-12 ${estrada}`}>
        {foto ? (
          <div className="relative aspect-[16/10] overflow-hidden bg-carbon lg:col-span-7 lg:aspect-auto lg:min-h-[34rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={srcDe(foto)}
              srcSet={srcSetDe(foto)}
              sizes="(min-width: 1024px) 58vw, 100vw"
              alt={foto.alt}
              width={foto.maior}
              height={foto.altura}
              decoding="async"
              loading="lazy"
              fetchPriority="low"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        ) : null}
        <Lote
          cor="cerrado"
          sulco={foto ? 0 : -34}
          className={`flex flex-col justify-center px-6 py-12 sm:px-10 md:py-16 lg:px-12 ${
            foto ? "lg:col-span-5" : "lg:col-span-12 lg:px-20 lg:py-24"
          }`}
        >
          <h2
            id={`${id}-titulo`}
            className={`text-hi ${
              foto
                ? "text-[clamp(1.85rem,1.3rem+1.8vw,2.85rem)] leading-[1.06]"
                : "max-w-[22ch] text-[clamp(2rem,1.2rem+3vw,4.25rem)] leading-[1.02]"
            }`}
          >
            <ComEnfase texto={dados.frase} enfase={dados.enfase} />
          </h2>
          {dados.apoio ? (
            <p className="mt-6 max-w-[46ch] text-lead text-mid">{dados.apoio}</p>
          ) : null}
          {fatos.length ? (
            <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-line pt-5 sm:grid-cols-2">
              {fatos.map((f) => (
                <div key={f.chave + f.valor}>
                  <dt className="ch-rotulo text-low">{f.chave}</dt>
                  <dd className="mt-1 text-[1.0625rem] leading-snug font-medium text-hi">
                    {f.valor}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
          <div className="mt-10">
            <Botao href={linkDoCta(dados.cta)} icone={<WhatsApp className="size-4" />}>
              {dados.cta.rotulo}
            </Botao>
          </div>
        </Lote>
      </Reveal>
    </section>
  );
}
