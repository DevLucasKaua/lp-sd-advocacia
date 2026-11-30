import { conteudo, INSTAGRAM_URL, linkDoCta, urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Email, Instagram, Mapa, WhatsApp } from "@/ui/Icones";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { TituloSecao } from "../ui/TituloSecao";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

type Props = { id: string; dados: DadosDe<"contato"> };

const classeLink =
  "link-regua flex min-h-11 items-center gap-3 py-2 text-(--color-tinta-hi) transition-colors duration-300 ease-dvsy";
const regua = { "--regua-offset": "0.35rem" } as React.CSSProperties;

/** Fecho em tinta, espelho do hero: título, apoio e CTA à esquerda, lista de contato à direita. */
export function Contato({ id, dados }: Props) {
  const { contato } = conteudo;
  const { endereco } = contato;
  const selo = endereco
    ? `Atendimento presencial em ${endereco.cidade}, ${endereco.uf}${
        contato.atendimentoOnline ? " e online em todo o Brasil" : ""
      }`
    : contato.atendimentoOnline
      ? "Atendimento online em todo o Brasil"
      : null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-tom="tinta"
      className="gutter bg-(--color-tinta) py-14 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <TituloSecao id={id} tom="tinta" semNumero>
                {dados.titulo}
              </TituloSecao>
            </Reveal>
            <Reveal atraso={0.1}>
              <p className="mt-5 max-w-[52ch] text-(--color-tinta-mid)">{dados.apoio}</p>
            </Reveal>
            <Reveal atraso={0.2}>
              <Botao
                href={linkDoCta(dados.cta)}
                externo
                icone={<WhatsApp className="size-4" />}
                className="mt-8 md:px-10 md:py-5"
              >
                {dados.cta.rotulo}
              </Botao>
            </Reveal>
            {selo ? (
              <Reveal atraso={0.3}>
                <p className="mt-8 inline-flex flex-wrap rounded-full border border-(--color-tinta-hi)/30 px-4 py-2 text-[12px] tracking-[0.06em] text-(--color-tinta-hi)/85">
                  {selo}
                </p>
              </Reveal>
            ) : null}
          </div>

          <Reveal atraso={0.15}>
            <ul className="flex flex-col gap-1 border-t border-(--color-tinta-linha) pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14">
              <li>
                <a
                  href={linkDoCta(dados.cta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classeLink}
                  style={regua}
                >
                  <WhatsApp className="size-5 shrink-0 text-(--color-tinta-mid)" />
                  {contato.telefoneExibicao}
                </a>
              </li>
              {contato.email ? (
                <li>
                  <a
                    href={`mailto:${contato.email}`}
                    className={`${classeLink} [overflow-wrap:anywhere]`}
                    style={regua}
                  >
                    <Email className="size-5 shrink-0 text-(--color-tinta-mid)" />
                    <EnderecoEmail email={contato.email} />
                  </a>
                </li>
              ) : null}
              {INSTAGRAM_URL ? (
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classeLink}
                    style={regua}
                  >
                    <Instagram className="size-5 shrink-0 text-(--color-tinta-mid)" />
                    {contato.instagramUsuario}
                  </a>
                </li>
              ) : null}
              {endereco ? (
                <li>
                  <a
                    href={urlMapa(`${endereco.logradouro}, ${endereco.cidade} ${endereco.uf}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${classeLink} items-start`}
                    style={regua}
                  >
                    <Mapa className="mt-0.5 size-5 shrink-0 text-(--color-tinta-mid)" />
                    <span>
                      {endereco.logradouro}
                      {endereco.bairro ? `, ${endereco.bairro}` : ""}. {endereco.cidade},{" "}
                      {endereco.uf}
                    </span>
                  </a>
                </li>
              ) : null}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
