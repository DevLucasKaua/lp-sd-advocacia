import { conteudo, linkDoCta, OAB, retratoReal } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { Reveal } from "../ui/Revela";
import { Botao } from "../ui/Botao";
import { Observador } from "../ui/Observador";
import { Selo } from "../ui/Selo";
import { Etiqueta, Palavras } from "../ui/Texto";

type Props = { id: string; dados: DadosDe<"sobre"> };

/**
 * Fundo musgo com caligrafia em relevo, a frase de origem em serifa grande
 * e um fio que corre até o selo e desce até o texto. À esquerda, o retrato
 * no mesmo arco da foto do hero, com nome e OAB embaixo, e os fatos. Sem
 * foto do cliente (F22), o arco é o bloco liso escuro que o script de
 * imagens gera na faixa da marca: com o selo na borda, continua sendo um
 * desenho, e não um buraco. Foto real sempre em cor, sem filtro.
 */
export function Sobre({ id, dados }: Props) {
  const { imagens, escritorio } = conteudo;
  const retrato = imagens.retrato;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-tom="musgo"
      className="caligrafia grao gutter relative overflow-hidden bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <Observador className="relative">
          {dados.eyebrow ? <Etiqueta className="mb-6">{dados.eyebrow}</Etiqueta> : null}
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
            <h2 id={`${id}-titulo`} className="text-h2 max-w-[17ch] text-hi">
              <Palavras texto={dados.titulo} enfase={dados.enfase} />
            </h2>
            <div aria-hidden className="relative hidden lg:block">
              <span className="fio-h absolute top-[3.2rem] left-0 w-[calc(100%-7rem)]" />
              <Selo id="selo-sobre" className="selo-entra absolute top-2 right-12 size-24" />
              <span className="fio-v absolute top-[8.4rem] right-[5.95rem] h-[calc(100%-4.6rem)]" />
            </div>
          </div>
        </Observador>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="order-2 flex flex-col gap-10 sm:flex-row sm:items-end lg:order-1">
            <Reveal className="w-[72%] max-w-[300px] shrink-0 sm:w-[44%] lg:w-[300px]">
              <figure>
                <div
                  className={`relative aspect-[4/5] overflow-hidden rounded-t-[999px] bg-carbon ${
                    retratoReal ? "" : "ring-1 ring-line-2"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={srcDe(retrato)}
                    srcSet={srcSetDe(retrato)}
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 44vw, 72vw"
                    alt={retrato.alt}
                    width={retrato.maior}
                    height={retrato.altura}
                    decoding="async"
                    loading="lazy"
                    className="h-full w-full object-cover object-[center_22%]"
                  />
                </div>
                <figcaption className="mt-4 flex flex-col gap-1">
                  <span className="font-display text-[1.5rem] leading-tight text-hi">
                    {escritorio.advogado.nome}
                  </span>
                  <span className="micro text-low">{OAB}</span>
                </figcaption>
              </figure>
            </Reveal>

            {dados.fatos ? (
              <Reveal atraso={0.1} className="w-full">
                <dl className="grid gap-px overflow-hidden rounded-cartao border border-line bg-line">
                  {dados.fatos.map((fato) => (
                    <div key={fato.valor} className="bg-canvas p-6">
                      <dt className="micro text-low">{fato.rotulo}</dt>
                      <dd className="mt-3 font-display text-[1.9rem] leading-[1.05] text-hi">
                        {fato.valor}
                      </dd>
                      {fato.legenda ? (
                        <dd className="mt-2 text-[0.95rem] text-mid">{fato.legenda}</dd>
                      ) : null}
                    </div>
                  ))}
                </dl>
              </Reveal>
            ) : null}
          </div>

          <Reveal atraso={0.1} className="order-1 lg:order-2">
            <div className="flex flex-col gap-5 text-mid lg:text-right">
              {dados.paragrafos.map((p) => (
                <p key={p.slice(0, 32)} className="text-[1.1rem] leading-[1.7]">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-9 flex lg:justify-end">
              <Botao href={linkDoCta(dados.cta)} externo whatsapp>
                {dados.cta.rotulo}
              </Botao>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
