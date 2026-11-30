import { conteudo, INSTAGRAM_URL, linkDoCta, linkWhatsApp } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Email, Instagram, Mapa, WhatsApp } from "@/ui/Icones";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

type Props = { id: string; dados: DadosDe<"contato"> };

const classeContato =
  "flex min-h-11 items-center gap-3 text-hi/70 transition-colors duration-200 hover:text-hi";

/**
 * Título em duas camadas: com quatro palavras ou mais, as três primeiras vão
 * em itálico pequeno e o resto em display extrabold caixa alta; mais curto,
 * tudo vai em display. O texto continua o do JSON, na íntegra e na ordem.
 */
function camadas(titulo: string): [string | null, string] {
  const palavras = titulo.split(" ");
  if (palavras.length < 4) return [null, titulo];
  return [palavras.slice(0, 3).join(" "), palavras.slice(3).join(" ")];
}

/**
 * Fechamento claro: o título em duas camadas, o apoio e o botão cheio à
 * esquerda; à direita, a lista de contatos com ícones e uma nota sobre o
 * atendimento acima de um fio.
 */
export function Contato({ id, dados }: Props) {
  const { contato } = conteudo;
  const [linhaUm, linhaDois] = camadas(dados.titulo);
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="bg-canvas py-14 md:py-20 lg:py-28">
      <div className="gutter mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
        <div>
          <Reveal>
            <h2 id={`${id}-titulo`} className="font-display text-hi">
              {linhaUm ? (
                <span className="block text-[clamp(1.375rem,1rem+1.9vw,2.5rem)] leading-[1.15] font-normal italic">
                  {linhaUm}
                </span>
              ) : null}
              <span className="mt-1 block text-[clamp(2.25rem,1.2rem+4.4vw,4.5rem)] leading-[0.98] font-extrabold uppercase [overflow-wrap:anywhere]">
                {linhaDois}
              </span>
            </h2>
          </Reveal>

          <Reveal atraso={0.1}>
            <p className="mt-8 max-w-xl text-mid">{dados.apoio}</p>
            <Botao
              href={linkDoCta(dados.cta)}
              externo
              icone={<WhatsApp className="size-4" />}
              className="mt-6"
            >
              {dados.cta.rotulo}
            </Botao>
          </Reveal>
        </div>

        <div className="flex flex-col gap-6 lg:pb-2">
          <ul className="flex flex-col gap-3">
            <Reveal atraso={0.16} como="li">
              <a
                href={linkWhatsApp("contato")}
                target="_blank"
                rel="noopener noreferrer"
                className={classeContato}
              >
                <WhatsApp className="size-6 shrink-0" />
                <span>{contato.telefoneExibicao}</span>
              </a>
            </Reveal>
            {contato.email ? (
              <Reveal atraso={0.22} como="li">
                <a href={`mailto:${contato.email}`} className={classeContato}>
                  <Email className="size-6 shrink-0" />
                  <span className="[overflow-wrap:anywhere]">
                    <EnderecoEmail email={contato.email} />
                  </span>
                </a>
              </Reveal>
            ) : null}
            {INSTAGRAM_URL ? (
              <Reveal atraso={0.28} como="li">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classeContato}
                >
                  <Instagram className="size-6 shrink-0" />
                  <span>{contato.instagramUsuario}</span>
                </a>
              </Reveal>
            ) : null}
            {contato.endereco ? (
              <Reveal atraso={0.34} como="li">
                <span className="flex min-h-11 items-center gap-3 text-hi/70">
                  <Mapa className="size-6 shrink-0" />
                  <span>
                    {contato.endereco.cidade}/{contato.endereco.uf}
                  </span>
                </span>
              </Reveal>
            ) : null}
          </ul>

          {contato.atendimentoOnline ? (
            <Reveal atraso={0.4}>
              <p className="border-t border-hi/15 pt-5 text-small text-low">
                {contato.endereco
                  ? `Atendimento presencial em ${contato.endereco.cidade} e online em todo o Brasil.`
                  : "Atendimento online em todo o Brasil."}
              </p>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
