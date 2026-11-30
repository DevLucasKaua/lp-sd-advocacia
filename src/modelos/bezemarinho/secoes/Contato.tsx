import { conteudo, INSTAGRAM_URL, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { FundoImagem } from "@/ui/FundoImagem";
import { Email, Instagram, WhatsApp } from "@/ui/Icones";
import { Parallax } from "@/ui/Parallax";
import { Reveal } from "@/ui/Reveal";
import { BotaoConversa } from "../ui/BotaoConversa";
import { Globo, Pino } from "../ui/Icones";
import { Rotulo } from "../ui/Rotulo";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

type Props = { id: string; dados: DadosDe<"contato"> };

const classeLink =
  "inline-flex min-h-11 items-center gap-3 font-semibold text-(--bm-luz) transition-colors duration-300 ease-dvsy hover:text-(--bm-champagne)";
const classeIcone = "size-4.5 shrink-0 text-(--bm-champagne)";

/**
 * Fechamento escuro sobre a foto de cena com véu de ameixa: chamada e botão
 * verde à esquerda, canais de atendimento num cartão translúcido à direita.
 */
export function Contato({ id, dados }: Props) {
  const { contato, imagens } = conteudo;
  const fundo = imagens.apoio[2] ?? imagens.hero;
  const endereco = contato.endereco;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative overflow-hidden bg-(--bm-plum-dark) py-20 text-(--bm-luz) sm:py-28"
    >
      <Parallax amplitude={7} className="absolute inset-0">
        <FundoImagem imagem={fundo} camada="nenhum" />
      </Parallax>
      <div aria-hidden className="absolute inset-0 bg-(--bm-plum-dark)/88" />

      <div className="gutter relative mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal className="flex flex-col items-start gap-5">
          <Rotulo escuro>Fale com o escritório</Rotulo>
          <h2 id={`${id}-titulo`} className="text-h2 text-(--bm-luz)">
            {dados.titulo}
          </h2>
          <p className="max-w-[56ch] text-lead text-(--bm-luz-mid)">{dados.apoio}</p>
          <BotaoConversa href={linkDoCta(dados.cta)} className="mt-2">
            {dados.cta.rotulo}
          </BotaoConversa>
        </Reveal>

        <Reveal atraso={0.1}>
          <ul className="flex flex-col gap-2 rounded-[22px] border border-(--bm-champagne)/20 bg-(--bm-plum-dark)/80 p-6 backdrop-blur-md sm:p-8">
            <li className="flex items-start gap-3 border-b border-(--bm-champagne)/12 pb-3">
              <WhatsApp className={`mt-3 ${classeIcone}`} />
              <div>
                <p className="text-micro font-bold tracking-[0.08em] text-(--bm-champagne) uppercase">
                  WhatsApp
                </p>
                <a
                  href={linkDoCta(dados.cta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classeLink}
                >
                  {contato.telefoneExibicao}
                </a>
              </div>
            </li>
            {contato.email ? (
              <li className="flex items-start gap-3 border-b border-(--bm-champagne)/12 pb-3">
                <Email className={`mt-3 ${classeIcone}`} />
                <div className="min-w-0">
                  <p className="text-micro font-bold tracking-[0.08em] text-(--bm-champagne) uppercase">
                    E-mail
                  </p>
                  <a
                    href={`mailto:${contato.email}`}
                    className={`${classeLink} [overflow-wrap:anywhere]`}
                  >
                    <EnderecoEmail email={contato.email} />
                  </a>
                </div>
              </li>
            ) : null}
            {INSTAGRAM_URL ? (
              <li className="flex items-start gap-3 border-b border-(--bm-champagne)/12 pb-3">
                <Instagram className={`mt-3 ${classeIcone}`} />
                <div>
                  <p className="text-micro font-bold tracking-[0.08em] text-(--bm-champagne) uppercase">
                    Instagram
                  </p>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classeLink}
                  >
                    {contato.instagramUsuario}
                  </a>
                </div>
              </li>
            ) : null}
            {endereco ? (
              <li className="flex items-start gap-3 border-b border-(--bm-champagne)/12 pb-3">
                <Pino className={`mt-3 ${classeIcone}`} />
                <div>
                  <p className="text-micro font-bold tracking-[0.08em] text-(--bm-champagne) uppercase">
                    Endereço
                  </p>
                  <address className="py-2.5 text-small text-(--bm-luz) not-italic">
                    {endereco.logradouro}
                    {endereco.bairro ? `, ${endereco.bairro}` : ""}
                    <br />
                    {endereco.cidade}/{endereco.uf}
                    {endereco.cep ? `, CEP ${endereco.cep}` : ""}
                  </address>
                </div>
              </li>
            ) : null}
            <li className="flex items-start gap-3">
              <Globo className={`mt-3 ${classeIcone}`} />
              <p className="py-2.5 text-small text-(--bm-luz)">
                {contato.atendimentoOnline
                  ? "Atendimento presencial e online em todo o Brasil"
                  : "Atendimento presencial com hora marcada"}
              </p>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
