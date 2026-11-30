import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { Reveal } from "../ui/Revela";
import { Botao } from "../ui/Botao";
import { Observador } from "../ui/Observador";
import { Palavras, Rubrica } from "../ui/Texto";

type Props = { id: string; dados: DadosDe<"destaque"> };

/**
 * A foto de apoio (ou a do hero) em tela cheia sob véu de veludo, abrindo
 * por recorte com a rolagem, e a frase grande por cima. `chamada.kicker`
 * vira o manuscrito acima da frase e `chamada.valor` uma caixa areia ao
 * lado do botão; `fatos` fecham numa régua fina.
 */
export function Destaque({ id, dados }: Props) {
  const foto = conteudo.imagens.apoio[0] ?? conteudo.imagens.hero;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-tom="veludo"
      className="relative overflow-hidden bg-canvas"
    >
      <div className="recorte-rolagem absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={srcDe(foto)}
          srcSet={srcSetDe(foto)}
          sizes="100vw"
          alt=""
          width={foto.maior}
          height={foto.altura}
          decoding="async"
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-b from-canvas/75 via-canvas/55 to-canvas/85"
        />
      </div>

      <div className="grao gutter relative mx-auto flex min-h-[78svh] max-w-[1440px] flex-col justify-center py-28">
        <Observador>
          {dados.chamada ? <Rubrica className="mb-6">{dados.chamada.kicker}</Rubrica> : null}
          <h2 id={`${id}-titulo`} className="max-w-[18ch] font-display text-h2 text-hi">
            <Palavras texto={dados.frase} enfase={dados.enfase} />
          </h2>
        </Observador>
        <Reveal atraso={0.2}>
          {dados.apoio ? (
            <p className="mt-8 max-w-[48ch] text-lead text-hi/90">{dados.apoio}</p>
          ) : null}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Botao href={linkDoCta(dados.cta)} externo whatsapp>
              {dados.cta.rotulo}
            </Botao>
            {dados.chamada ? (
              <p
                data-tom="areia"
                className="rounded-full bg-canvas px-5 py-2.5 text-[0.95rem] font-medium text-hi"
              >
                {dados.chamada.valor}
              </p>
            ) : null}
          </div>
          {dados.fatos ? (
            <dl className="mt-14 grid max-w-[760px] gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-3">
              {dados.fatos.map((fato) => (
                <div key={fato.valor}>
                  <dt className="micro text-low">{fato.rotulo}</dt>
                  <dd className="mt-2 font-display text-[2.2rem] leading-none text-hi">
                    {fato.valor}
                  </dd>
                  {fato.legenda ? (
                    <dd className="mt-2 text-[0.95rem] leading-snug text-mid">{fato.legenda}</dd>
                  ) : null}
                </div>
              ))}
            </dl>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
