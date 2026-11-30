import { conteudo, INSTAGRAM_URL, linkDoCta, urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Email, Instagram, Mapa, WhatsApp } from "@/ui/Icones";
import { Reveal } from "@/ui/Reveal";
import { Ornamento } from "../ui/Ornamento";
import { Pilula } from "../ui/Pilula";
import { Secao } from "../ui/Secao";
import { comItalico } from "../ui/Titulo";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

type Props = { id: string; dados: DadosDe<"contato"> };

const LINK =
  "-mx-2 flex min-h-11 items-start gap-3 rounded-[14px] px-2 py-2.5 text-body text-canvas transition-colors duration-300 ease-dvsy hover:bg-canvas/10 focus-visible:outline-canvas wrap-anywhere";

/**
 * Faixa escura de fechamento: título e pílula invertida à esquerda, os canais
 * numa lista translúcida à direita e o ramo no canto. Os textos ficam em
 * `text-canvas` sobre `bg-hi`, que inverte junto com o tema.
 */
export function Contato({ id, dados }: Props) {
  const { contato } = conteudo;
  const endereco = contato.endereco;
  const enderecoTexto = endereco
    ? `${endereco.logradouro}${endereco.bairro ? `, ${endereco.bairro}` : ""}, ${endereco.cidade}/${endereco.uf}`
    : null;
  return (
    <Secao id={id}>
      <div className="nd-painel relative overflow-hidden bg-hi">
        <Ornamento className="pointer-events-none absolute top-7 right-7 hidden h-12 w-40 text-canvas/50 lg:block" />

        <div className="relative grid grid-cols-1 gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-14">
          <Reveal className="flex flex-col items-start">
            <h2 id={`${id}-titulo`} className="max-w-[20ch] text-h2 text-canvas">
              {comItalico(dados.titulo)}
            </h2>
            <p className="mt-5 max-w-[46ch] text-body text-canvas">{dados.apoio}</p>
            <Pilula
              href={linkDoCta(dados.cta)}
              invertido
              icone={<WhatsApp className="size-4 shrink-0" />}
              className="mt-9 w-full focus-visible:outline-canvas sm:w-auto"
            >
              {dados.cta.rotulo}
            </Pilula>
          </Reveal>

          <Reveal atraso={0.1} className="md:self-center lg:self-start lg:pt-20">
            <ul className="flex flex-col gap-1 rounded-cartao bg-canvas/10 p-5 md:p-6">
              {enderecoTexto ? (
                <li>
                  <a
                    href={urlMapa(enderecoTexto)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK}
                  >
                    <Mapa className="mt-0.5 size-5 shrink-0" />
                    <span>{enderecoTexto}</span>
                  </a>
                </li>
              ) : null}
              <li>
                <a
                  href={linkDoCta(dados.cta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK}
                >
                  <WhatsApp className="mt-0.5 size-5 shrink-0" />
                  <span>{contato.telefoneExibicao}</span>
                </a>
              </li>
              {contato.email ? (
                <li>
                  <a href={`mailto:${contato.email}`} className={LINK}>
                    <Email className="mt-0.5 size-5 shrink-0" />
                    <span>
                      <EnderecoEmail email={contato.email} />
                    </span>
                  </a>
                </li>
              ) : null}
              {INSTAGRAM_URL ? (
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK}
                  >
                    <Instagram className="mt-0.5 size-5 shrink-0" />
                    <span>{contato.instagramUsuario}</span>
                  </a>
                </li>
              ) : null}
            </ul>
          </Reveal>
        </div>
      </div>
    </Secao>
  );
}
