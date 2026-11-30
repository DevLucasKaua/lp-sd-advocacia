import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { WhatsApp } from "@/ui/Icones";
import { Botao } from "../ui/Botao";
import { ComEnfase } from "../ui/Enfase";
import { Lote } from "../ui/Lote";
import { Reveal } from "../ui/Revela";
import { Rotulo } from "../ui/Rotulo";
import { classeSecao, estrada, miolo } from "../ui/estilos";

type Props = { id: string; dados: DadosDe<"sobre"> };

/**
 * O escritório: o retrato num lote vertical colado a um lote de barro com
 * o texto. O nome e a OAB ficam numa placa de palha no pé do retrato, então
 * sem foto do cliente (o bloco liso da faixa escura, F22/F24) o lote do
 * retrato continua sendo um lote com dono, e não um buraco. Foto real
 * sempre em cor, sem filtro.
 */
export function Sobre({ id, dados }: Props) {
  const { escritorio, imagens } = conteudo;
  const retrato = imagens.retrato;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={classeSecao}>
      <Reveal className={`${miolo} grid lg:grid-cols-12 ${estrada}`}>
        <figure className="relative aspect-[4/5] overflow-hidden bg-carbon sm:aspect-[5/4] md:aspect-[16/11] lg:col-span-5 lg:aspect-auto lg:min-h-[40rem]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={srcDe(retrato)}
            srcSet={srcSetDe(retrato)}
            sizes="(min-width: 1024px) 40vw, 100vw"
            alt={retrato.alt}
            width={retrato.maior}
            height={retrato.altura}
            decoding="async"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[center_22%]"
          />
          <figcaption className="absolute bottom-0 left-0 max-w-[calc(100%-1.5rem)]">
            <Lote cor="palha" className="px-5 py-4">
              <span className="block text-[1.0625rem] leading-snug font-semibold text-hi">
                {escritorio.advogado.nome}
              </span>
              <span className="ch-rotulo mt-1 block text-mid">{OAB}</span>
            </Lote>
          </figcaption>
        </figure>

        <Lote
          cor="barro"
          sulco={0}
          className="flex flex-col justify-center px-6 py-12 sm:px-10 md:py-16 lg:col-span-7 lg:px-14 lg:py-20 xl:px-20"
        >
          <Rotulo texto={dados.eyebrow} className="mb-6" />
          <h2 id={`${id}-titulo`} className="max-w-[18ch] text-h2 text-hi">
            <ComEnfase texto={dados.titulo} enfase={dados.enfase} />
          </h2>
          <div className="mt-8 flex max-w-[60ch] flex-col gap-5 text-body text-mid">
            {dados.paragrafos.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
          {dados.fatos?.length ? (
            <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-3">
              {dados.fatos.map((f, i) => (
                <div key={f.valor}>
                  <dt className="ch-rotulo text-low">{f.rotulo ?? `Dado ${i + 1}`}</dt>
                  <dd className="mt-1 text-[1.0625rem] leading-snug font-medium text-hi">
                    {f.valor}
                    {f.legenda ? <span className="block text-mid">{f.legenda}</span> : null}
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
