import { conteudo, INSTAGRAM_URL, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "@/ui/Botao";
import { FundoImagem } from "@/ui/FundoImagem";
import { Email, Instagram, Mapa, WhatsApp } from "@/ui/Icones";
import { Parallax } from "@/ui/Parallax";
import { Reveal } from "@/ui/Reveal";
import { TituloSecao } from "@/ui/TituloSecao";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

type Props = { id: string; dados: DadosDe<"contato"> };

const classeLink = "link-regua mt-3 inline-flex min-h-11 items-center gap-3 text-small text-hi";
const regua = { "--regua-offset": "0.6rem" } as React.CSSProperties;

/** Banda de fechamento full-bleed com painel translúcido. */
export function Contato({ id, dados }: Props) {
  const { contato } = conteudo;
  const fundo = conteudo.imagens.apoio[2] ?? conteudo.imagens.hero;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative overflow-hidden py-20 sm:py-28"
    >
      <Parallax amplitude={7} className="absolute inset-0">
        <FundoImagem imagem={fundo} camada="suave" veu={10} />
      </Parallax>

      <div className="gutter relative mx-auto max-w-[1440px]">
        <Reveal>
          <div className="vidro rounded-cartao p-7 sm:p-10 lg:p-14">
            <div className="max-w-[62ch]">
              <TituloSecao id={`${id}-titulo`}>{dados.titulo}</TituloSecao>
              <p className="mt-5 text-lead text-hi/85">{dados.apoio}</p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Botao href={linkDoCta(dados.cta)} externo icone={<WhatsApp className="size-4" />}>
                  {dados.cta.rotulo}
                </Botao>
                {contato.email ? (
                  <Botao href={`mailto:${contato.email}`} variante="secundario">
                    Enviar e-mail
                  </Botao>
                ) : null}
              </div>
            </div>

            <Reveal atraso={0.1}>
              <ul className="mt-14 grid gap-6 border-t border-line pt-10 sm:grid-cols-3">
                <li>
                  <h3 className="micro text-mid">WhatsApp</h3>
                  <a
                    href={linkDoCta(dados.cta)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classeLink}
                    style={regua}
                  >
                    <WhatsApp className="size-4 shrink-0 text-mid" />
                    {contato.telefoneExibicao}
                  </a>
                </li>
                {contato.email ? (
                  <li>
                    <h3 className="micro text-mid">E-mail</h3>
                    <a
                      href={`mailto:${contato.email}`}
                      className={`${classeLink} [overflow-wrap:anywhere]`}
                      style={regua}
                    >
                      <Email className="size-4 shrink-0 text-mid" />
                      <EnderecoEmail email={contato.email} />
                    </a>
                  </li>
                ) : null}
                {INSTAGRAM_URL ? (
                  <li>
                    <h3 className="micro text-mid">Instagram</h3>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={classeLink}
                      style={regua}
                    >
                      <Instagram className="size-4 shrink-0 text-mid" />
                      {contato.instagramUsuario}
                    </a>
                  </li>
                ) : contato.endereco ? (
                  <li>
                    <h3 className="micro text-mid">Endereço</h3>
                    <p className={`${classeLink} not-italic`}>
                      <Mapa className="size-4 shrink-0 text-mid" />
                      {contato.endereco.cidade}/{contato.endereco.uf}
                    </p>
                  </li>
                ) : null}
              </ul>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
