import { conteudo } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Deslize } from "../ui/Deslize";
import { Palavras } from "../ui/Palavras";
import { RevelaClip } from "../ui/RevelaClip";
import { Rotulo } from "../ui/Rotulo";
import { Selo } from "../ui/Selo";
import { ehEquipe } from "../ui/equipe";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/** As colunas andam em velocidades diferentes, como fotos soltas na mesa. */
const DISTANCIAS = [24, 64, 36, 52];

/**
 * Grafite. Quando as credenciais são a equipe (itens com `oab` ou
 * `atuacao`), cada item é uma pessoa com o retrato de imagens.apoio na mesma
 * ordem: o retrato abre por clip-path, nasce em tons de cinza e ganha cor ao
 * passar o ponteiro, e a área de atuação vem num selo em caligrafia. Sem
 * isso, as credenciais vêm em cartões de fio numerados.
 */
export function Credenciais({ id, dados }: Props) {
  const equipe = ehEquipe(dados.itens);
  const { rotulo, numero } = marcaDaSecao(id, equipe ? "Equipe" : "Formação");

  return (
    <section
      id={id}
      data-grafite
      aria-labelledby={`${id}-titulo`}
      className="gutter relative isolate overflow-hidden py-24 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <Rotulo numero={numero}>{rotulo}</Rotulo>
        </Reveal>
        <h2
          id={`${id}-titulo`}
          className="mt-7 max-w-[18ch] font-display text-h2 font-light tracking-[-0.02em] text-hi"
        >
          <Palavras texto={dados.titulo} />
        </h2>

        {equipe ? <Equipe itens={dados.itens} /> : <Lista itens={dados.itens} />}
      </div>
    </section>
  );
}

function Equipe({ itens }: { itens: DadosDe<"credenciais">["itens"] }) {
  const fotos = conteudo.imagens.apoio;
  const colunas = itens.length >= 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3";
  return (
    <ul className={`mt-16 grid gap-14 sm:mt-20 md:gap-8 lg:gap-12 ${colunas}`}>
      {itens.map((pessoa, i) => {
        const foto = fotos[i];
        return (
          <li key={pessoa.rotulo}>
            <Deslize distancia={DISTANCIAS[i % DISTANCIAS.length]}>
              <figure className="pb-retrato">
                {foto ? (
                  <RevelaClip className="aspect-[4/5] rounded-[20px] bg-carbon">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={srcDe(foto)}
                      srcSet={srcSetDe(foto)}
                      sizes="(min-width: 768px) 30vw, 92vw"
                      alt={foto.alt}
                      width={foto.maior}
                      height={foto.altura}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[50%_18%]"
                    />
                  </RevelaClip>
                ) : null}
                <figcaption className={foto ? "-mt-5 pl-1" : "pl-1"}>
                  {pessoa.atuacao ? (
                    <p className="mb-5 text-[1.3rem]">
                      <Selo inclinacao={i % 2 ? 2.5 : -2.5} atraso={0.2}>
                        {pessoa.atuacao}
                      </Selo>
                    </p>
                  ) : null}
                  <h3 className="text-[1.35rem] leading-tight font-extrabold text-hi uppercase">
                    {pessoa.rotulo}
                  </h3>
                  {pessoa.oab ? (
                    <p className="micro mt-2 tracking-[0.16em] text-low">{pessoa.oab}</p>
                  ) : null}
                  {pessoa.detalhe ? (
                    <p className="mt-4 max-w-[40ch] font-light text-mid">{pessoa.detalhe}</p>
                  ) : null}
                </figcaption>
              </figure>
            </Deslize>
          </li>
        );
      })}
    </ul>
  );
}

function Lista({ itens }: { itens: DadosDe<"credenciais">["itens"] }) {
  return (
    <RevealGroup
      como="ul"
      className="mt-16 grid gap-6 sm:mt-20 md:grid-cols-2 lg:gap-8"
      intervalo={0.08}
    >
      {itens.map((item, i) => (
        <RevealItem
          key={item.rotulo}
          como="li"
          className="flex flex-col rounded-[20px] border border-line-2 p-8 sm:p-10"
        >
          <div className="flex items-center gap-4">
            <span className="text-[0.95rem] font-extrabold tracking-[0.06em] text-low">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span aria-hidden className="h-[2px] w-8 rounded-full bg-[var(--pb-bronze)]" />
          </div>
          <h3 className="mt-6 text-[clamp(1.15rem,1rem+0.5vw,1.4rem)] leading-snug font-extrabold text-hi uppercase">
            {item.rotulo}
          </h3>
          {item.detalhe ? (
            <p className="mt-3 max-w-[46ch] font-light text-mid">{item.detalhe}</p>
          ) : null}
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
