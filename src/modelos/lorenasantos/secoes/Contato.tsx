import { conteudo, INSTAGRAM_URL, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Email, Instagram, Mapa, WhatsApp } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { dividirTitulo, estiloLinhaGrande } from "../ui/Titulo";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

type Props = { id: string; dados: DadosDe<"contato"> };

const classeItem =
  "flex min-h-11 items-center gap-3 text-mid transition-colors duration-300 ease-dvsy hover:text-hi";

/**
 * Fechamento no creme: título de duas camadas (a última palavra em caixa
 * alta gigante), parágrafo e o único botão cheio da página; à direita, a
 * lista de contatos com ícones, alinhada pela base do bloco.
 */
export function Contato({ id, dados }: Props) {
  const { contato } = conteudo;
  const titulo = dividirTitulo(dados.titulo);
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="py-14 md:py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 md:px-10 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-16">
        <div>
          <Reveal>
            <h2 id={`${id}-titulo`} className="ls-titulo-contato text-hi">
              {titulo.apoio ? (
                <>
                  <span className="ls-linha-apoio">{titulo.apoio}</span>
                  <span className="ls-linha-grande" style={estiloLinhaGrande(titulo.grande)}>
                    {titulo.grande}
                  </span>
                </>
              ) : (
                <span className="ls-linha-apoio text-[clamp(2rem,1.4rem_+_3vw,4rem)]">
                  {titulo.grande}
                </span>
              )}
            </h2>
          </Reveal>

          <Reveal atraso={0.1}>
            <p className="mt-8 max-w-xl text-lead text-mid">{dados.apoio}</p>
            <div className="mt-6">
              <Botao
                href={linkDoCta(dados.cta)}
                externo
                variante="primario"
                icone={<WhatsApp className="size-4 shrink-0" />}
              >
                {dados.cta.rotulo}
              </Botao>
            </div>
          </Reveal>
        </div>

        <RevealGroup como="ul" className="flex flex-col gap-3 lg:self-end lg:pb-2" intervalo={0.06}>
          <RevealItem como="li">
            <a
              href={linkDoCta(dados.cta)}
              target="_blank"
              rel="noopener noreferrer"
              className={classeItem}
            >
              <WhatsApp className="size-6 shrink-0" />
              <span>{contato.telefoneExibicao}</span>
            </a>
          </RevealItem>
          {contato.email ? (
            <RevealItem como="li">
              <a href={`mailto:${contato.email}`} className={classeItem}>
                <Email className="size-6 shrink-0" />
                <span className="[overflow-wrap:anywhere]">
                  <EnderecoEmail email={contato.email} />
                </span>
              </a>
            </RevealItem>
          ) : null}
          {INSTAGRAM_URL ? (
            <RevealItem como="li">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={classeItem}
              >
                <Instagram className="size-6 shrink-0" />
                <span>{contato.instagramUsuario}</span>
              </a>
            </RevealItem>
          ) : null}
          {contato.endereco || contato.atendimentoOnline ? (
            <RevealItem como="li">
              <p className={classeItem}>
                <Mapa className="size-6 shrink-0" />
                <span>
                  {contato.endereco ? `${contato.endereco.cidade}/${contato.endereco.uf}` : ""}
                  {contato.endereco && contato.atendimentoOnline ? ", " : ""}
                  {contato.atendimentoOnline ? "atendimento online em todo o Brasil" : ""}
                </span>
              </p>
            </RevealItem>
          ) : null}
        </RevealGroup>
      </div>
    </section>
  );
}
