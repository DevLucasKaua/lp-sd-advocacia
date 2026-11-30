import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Magnetico } from "../ui/Magnetico";
import { Deslize } from "../ui/Deslize";
import { Selo } from "../ui/Selo";
import { TextoAceso } from "../ui/TextoAceso";
import { destaqueEhFotoReal, fotoDoDestaque } from "../ui/equipe";

type Props = { id: string; dados: DadosDe<"destaque"> };

/**
 * A foto (em preto e branco quando é de acervo; a do cliente fica em cor) sob um véu grafite, a primeira
 * parte da frase pesada e enorme, o resto fino acendendo com a rolagem e as
 * duas últimas palavras no selo claro em caligrafia ("possível pedir.").
 * A foto (a primeira de imagens.apoio que não é retrato da equipe, ou o
 * retrato) corre em parallax por trás do véu.
 */
export function Destaque({ id, dados }: Props) {
  const foto = fotoDoDestaque();
  const cinza = !destaqueEhFotoReal();
  const virgula = dados.frase.indexOf(",");
  const forte = virgula > 0 ? dados.frase.slice(0, virgula + 1) : "";
  const palavras = (virgula > 0 ? dados.frase.slice(virgula + 1) : dados.frase).trim().split(" ");
  const fecho = palavras.slice(-2).join(" ");
  const meio = palavras.slice(0, -2).join(" ");

  return (
    <section
      id={id}
      data-grafite
      aria-labelledby={`${id}-titulo`}
      className="relative isolate overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Deslize distancia={56} className="absolute inset-x-0 -top-[9%] -bottom-[9%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={srcDe(foto)}
            srcSet={srcSetDe(foto)}
            sizes="100vw"
            alt={foto.alt}
            width={foto.maior}
            height={foto.altura}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover object-[76%_12%]${cinza ? " grayscale" : ""}`}
          />
        </Deslize>
      </div>
      <div aria-hidden className="pb-veu absolute inset-0 -z-10" />

      <div className="gutter mx-auto flex min-h-[88svh] max-w-[1440px] items-center py-28 sm:py-36">
        <div className="max-w-[min(100%,52rem)]">
          <h2 id={`${id}-titulo`} className="text-hi">
            {forte ? (
              <span className="block text-[clamp(2.3rem,1.3rem+4vw,5rem)] leading-[1] font-extrabold tracking-[-0.03em]">
                {forte}
              </span>
            ) : null}
            {meio ? (
              <TextoAceso
                como="span"
                texto={meio}
                className="mt-5 text-[clamp(1.6rem,1.1rem+2vw,3rem)] leading-[1.15] font-extralight"
              />
            ) : null}
            <span className="mt-4 block text-[clamp(2rem,1.3rem+2.6vw,3.6rem)]">
              <Selo inclinacao={-3} atraso={0.2}>
                {fecho}
              </Selo>
            </span>
          </h2>
          {dados.apoio ? (
            <Reveal>
              <p className="mt-10 max-w-[44ch] text-lead font-light text-mid">{dados.apoio}</p>
            </Reveal>
          ) : null}
          <Reveal>
            <Magnetico className="mt-10 inline-block">
              <Botao href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</Botao>
            </Magnetico>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
