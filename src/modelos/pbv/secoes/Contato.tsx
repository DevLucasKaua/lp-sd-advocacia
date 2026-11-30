import { conteudo, INSTAGRAM_URL, linkDoCta, urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { EnderecoEmail } from "@/ui/EnderecoEmail";
import { Email, Instagram, Mapa, WhatsApp } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { CarimboDoEscritorio } from "../ui/CarimboDoEscritorio";
import { Magnetico } from "../ui/Magnetico";
import { Palavras } from "../ui/Palavras";
import { Pilha } from "../ui/Pilha";
import { Rotulo } from "../ui/Rotulo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"contato"> };

const classeLinha =
  "flex min-h-16 items-center gap-5 border-b border-line py-4 text-hi transition-colors duration-300 hover:text-accent-hover";

/**
 * Tinta: convite e botão à esquerda; à direita um cartão de papel com os
 * canais e o endereço (com o cartão greige torto atrás) e o
 * carimbo da assinatura no canto.
 */
export function Contato({ id, dados }: Props) {
  const { rotulo, numero } = marcaDaSecao(id, "Contato");
  const { contato } = conteudo;
  const endereco = contato.endereco;
  return (
    <section
      id={id}
      data-tinta
      aria-labelledby={`${id}-titulo`}
      className="gutter relative isolate overflow-hidden py-24 sm:py-36"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <div>
          <Reveal>
            <Rotulo numero={numero}>{rotulo}</Rotulo>
          </Reveal>
          <h2
            id={`${id}-titulo`}
            className="mt-7 max-w-[16ch] font-display text-h2 font-light tracking-[-0.02em] text-hi"
          >
            <Palavras texto={dados.titulo} />
          </h2>
          <Reveal>
            <p className="mt-7 max-w-[44ch] text-lead font-light text-mid">{dados.apoio}</p>
          </Reveal>
          <Reveal>
            <Magnetico className="mt-10 inline-block">
              <Botao href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</Botao>
            </Magnetico>
          </Reveal>
        </div>

        <div className="relative">
          <Pilha fundo="rounded-[22px] bg-[var(--pb-greige)]" lado="direita">
            <div
              data-papel
              className="rounded-[22px] p-8 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] sm:p-12"
            >
              <RevealGroup como="ul" className="[&>li:last-child>a]:border-b-0" intervalo={0.08}>
                <RevealItem como="li">
                  <a
                    href={linkDoCta(dados.cta)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classeLinha}
                  >
                    <WhatsApp className="size-5 shrink-0" />
                    <span className="text-[1.5rem] font-extrabold tracking-[-0.01em]">
                      {contato.telefoneExibicao}
                    </span>
                  </a>
                </RevealItem>
                {contato.email ? (
                  <RevealItem como="li">
                    <a
                      href={`mailto:${contato.email}`}
                      className={`${classeLinha} [overflow-wrap:anywhere]`}
                    >
                      <Email className="size-5 shrink-0" />
                      <EnderecoEmail email={contato.email} />
                    </a>
                  </RevealItem>
                ) : null}
                {INSTAGRAM_URL ? (
                  <RevealItem como="li">
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={classeLinha}
                    >
                      <Instagram className="size-5 shrink-0" />
                      {contato.instagramUsuario}
                    </a>
                  </RevealItem>
                ) : null}
                {endereco ? (
                  <RevealItem como="li">
                    <a
                      href={urlMapa(`${endereco.logradouro}, ${endereco.cidade} - ${endereco.uf}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${classeLinha} items-start`}
                    >
                      <Mapa className="mt-1 size-5 shrink-0" />
                      <span>
                        <span className="block font-semibold">{endereco.logradouro}</span>
                        <span className="block font-light">
                          {endereco.bairro ? `${endereco.bairro}, ` : ""}
                          {endereco.cidade}/{endereco.uf}
                        </span>
                        <span className="micro mt-2 block tracking-[0.16em] text-low">
                          Abrir no mapa
                        </span>
                      </span>
                    </a>
                  </RevealItem>
                ) : null}
              </RevealGroup>
            </div>
          </Pilha>
          <CarimboDoEscritorio
            tom="claro"
            className="absolute -top-10 -left-4 h-[84px] w-[182px] drop-shadow-[0_14px_22px_rgb(0_0_0/0.35)] sm:-left-12 sm:h-[104px] sm:w-[226px]"
          />
        </div>
      </div>
    </section>
  );
}
