import { conteudo, INSTAGRAM_URL, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { WhatsApp } from "@/ui/Icones";
import { Marca } from "@/ui/Marca";
import { Reveal } from "@/ui/Reveal";
import { Pilula } from "../ui/Pilula";
import { comPrata } from "../ui/Titulo";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

type Props = { id: string; dados: DadosDe<"contato"> };

const classeLink =
  "inline-flex min-h-11 min-w-11 items-center text-small text-low transition-colors duration-300 ease-dvsy hover:text-hi";

/** O "CTA final" da origem: marca, frase em prata, um botão e os contatos secundários em linha. */
export function Contato({ id, dados }: Props) {
  const { contato } = conteudo;
  const { inicio, prata } = comPrata(dados.titulo);
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative overflow-hidden border-t border-line py-16 sm:py-20 lg:py-24"
    >
      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-carbon to-canvas" />
      <div aria-hidden className="fb-halo-topo absolute inset-0 opacity-60" />

      <div className="gutter relative mx-auto max-w-4xl text-center">
        <Reveal>
          <div className="mb-7 flex justify-center sm:mb-8">
            <Marca sobreEscuro />
          </div>
          <h2 id={`${id}-titulo`} className="text-h2 text-hi">
            {inicio}
            {prata ? <span className="fb-prata block sm:mt-2">{prata}</span> : null}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-body font-light text-mid sm:mt-6">
            {dados.apoio}
          </p>
          <Pilula
            href={linkDoCta(dados.cta)}
            externo
            icone={<WhatsApp className="size-5" />}
            className="mt-8 sm:mt-9"
          >
            {dados.cta.rotulo}
          </Pilula>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-1">
            <li>
              <a
                href={linkDoCta(dados.cta)}
                target="_blank"
                rel="noopener noreferrer"
                className={classeLink}
              >
                {contato.telefoneExibicao}
              </a>
            </li>
            {contato.email ? (
              <li>
                <a
                  href={`mailto:${contato.email}`}
                  className={`${classeLink} [overflow-wrap:anywhere]`}
                >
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
                >
                  {contato.instagramUsuario}
                </a>
              </li>
            ) : null}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
