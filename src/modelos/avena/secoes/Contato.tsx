import { conteudo, INSTAGRAM_URL, linkDoCta, urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { EnderecoEmail } from "@/ui/EnderecoEmail";
import { Email, Instagram, WhatsApp } from "@/ui/Icones";
import { Marca } from "@/ui/Marca";
import { Reveal } from "../ui/Revela";
import { Botao } from "../ui/Botao";
import { Selo } from "../ui/Selo";
import { Observador } from "../ui/Observador";
import { Palavras, Rubrica } from "../ui/Texto";

type Props = { id: string; dados: DadosDe<"contato"> };

const classeLink =
  "link-regua inline-flex min-h-11 items-center gap-3 text-[1.05rem] text-hi [overflow-wrap:anywhere]";

/**
 * Fecho em veludo: a frase grande, os canais de contato numa régua fina
 * (com o endereço, se houver) e a marca do escritório embaixo, sob o selo.
 */
export function Contato({ id, dados }: Props) {
  const { contato } = conteudo;
  const end = contato.endereco;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-tom="veludo"
      className="grao gutter relative overflow-hidden bg-canvas pt-28 pb-20 sm:pt-36"
    >
      <div className="mx-auto max-w-[1200px] text-center">
        <Observador>
          {dados.eyebrow ? <Rubrica className="mb-6">{dados.eyebrow}</Rubrica> : null}
          <h2 id={`${id}-titulo`} className="mx-auto max-w-[16ch] text-h2 text-hi">
            <Palavras texto={dados.titulo} enfase={dados.enfase} />
          </h2>
        </Observador>
        <Reveal atraso={0.15}>
          <p className="mx-auto mt-8 max-w-[52ch] text-lead text-mid">{dados.apoio}</p>
          <div className="mt-10 flex justify-center">
            <Botao href={linkDoCta(dados.cta)} externo whatsapp>
              {dados.cta.rotulo}
            </Botao>
          </div>
        </Reveal>

        <Reveal atraso={0.1}>
          <ul className="mx-auto mt-16 flex max-w-[860px] flex-col items-center justify-center gap-x-10 gap-y-2 border-y border-line py-5 sm:flex-row sm:flex-wrap">
            <li>
              <a
                href={linkDoCta(dados.cta)}
                target="_blank"
                rel="noopener noreferrer"
                className={classeLink}
                style={{ "--regua-offset": "0.5rem" } as React.CSSProperties}
              >
                <WhatsApp className="size-4 shrink-0 text-accent" />
                {contato.telefoneExibicao}
              </a>
            </li>
            {INSTAGRAM_URL ? (
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classeLink}
                  style={{ "--regua-offset": "0.5rem" } as React.CSSProperties}
                >
                  <Instagram className="size-4 shrink-0 text-accent" />
                  {contato.instagramUsuario}
                </a>
              </li>
            ) : null}
            {contato.email ? (
              <li>
                <a
                  href={`mailto:${contato.email}`}
                  className={classeLink}
                  style={{ "--regua-offset": "0.5rem" } as React.CSSProperties}
                >
                  <Email className="size-4 shrink-0 text-accent" />
                  <EnderecoEmail email={contato.email} />
                </a>
              </li>
            ) : null}
            {end ? (
              <li>
                <a
                  href={urlMapa(`${end.logradouro}, ${end.cidade} ${end.uf}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classeLink}
                  style={{ "--regua-offset": "0.5rem" } as React.CSSProperties}
                >
                  <span aria-hidden className="text-accent">
                    {"//"}
                  </span>
                  {end.cidade}/{end.uf}
                </a>
              </li>
            ) : null}
          </ul>
        </Reveal>

        {dados.fatos ? (
          <Reveal atraso={0.1}>
            <dl className="mx-auto mt-14 grid max-w-[860px] gap-6 sm:grid-cols-3">
              {dados.fatos.map((fato) => (
                <div key={fato.valor}>
                  <dt className="micro text-low">{fato.rotulo}</dt>
                  <dd className="mt-2 font-display text-[2rem] leading-none text-hi">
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

        <Reveal atraso={0.1} className="mt-20 flex flex-col items-center gap-6">
          <Selo id="selo-contato" className="size-16" />
          <Marca variante="rodape" sobreEscuro className="object-center" />
        </Reveal>
      </div>
    </section>
  );
}
