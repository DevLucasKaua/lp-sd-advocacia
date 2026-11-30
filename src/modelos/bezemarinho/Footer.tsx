import { conteudo, INSTAGRAM_URL, linkWhatsApp, NAV, OAB } from "@/conteudo/carregar";
import { Email, Instagram, WhatsApp } from "@/ui/Icones";
import { Marca } from "@/ui/Marca";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Globo, Pino } from "./ui/Icones";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const classeLink =
  "inline-flex min-h-11 items-center gap-3 text-(--bm-luz) transition-colors duration-300 ease-dvsy hover:text-(--bm-champagne)";
const classeIcone = "mt-0.5 size-4.5 shrink-0 text-(--bm-champagne)";

/**
 * Rodapé em ameixa quase preta, três colunas (marca, atendimento, navegação),
 * o aviso da OAB entre duas réguas e a linha de direitos no fim.
 */
export function Footer() {
  const { contato, escritorio, rodape } = conteudo;
  const endereco = contato.endereco;

  return (
    <footer
      id="rodape"
      className="gutter border-t border-(--bm-champagne)/12 bg-(--bm-plum-deep) pt-16 pb-8 text-small text-(--bm-luz-mid)"
    >
      <div className="mx-auto max-w-[1180px]">
        <RevealGroup className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12">
          <RevealItem>
            <div className="[&_span]:text-(--bm-luz)">
              <Marca variante="rodape" sobreEscuro />
            </div>
            <p className="mt-2 text-micro font-bold tracking-[0.08em] text-(--bm-champagne) uppercase">
              {escritorio.advogado.tratamento} {escritorio.advogado.nome}, {OAB}
            </p>
            <p className="mt-5 max-w-[46ch] leading-relaxed">{rodape.descricao}</p>
          </RevealItem>

          <RevealItem>
            <h2 className="text-h3 font-bold text-(--bm-champagne)">Atendimento</h2>
            <ul className="mt-5 flex flex-col gap-3">
              <li className="flex items-start gap-3">
                <WhatsApp className={classeIcone} />
                <div>
                  <strong className="block text-(--bm-luz)">WhatsApp</strong>
                  <a
                    href={linkWhatsApp("rodape")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classeLink}
                  >
                    {contato.telefoneExibicao}
                  </a>
                </div>
              </li>
              {contato.email ? (
                <li className="flex items-start gap-3">
                  <Email className={classeIcone} />
                  <div className="min-w-0">
                    <strong className="block text-(--bm-luz)">E-mail</strong>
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
                <li className="flex items-start gap-3">
                  <Instagram className={classeIcone} />
                  <div>
                    <strong className="block text-(--bm-luz)">Instagram</strong>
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
                <li className="flex items-start gap-3">
                  <Pino className={classeIcone} />
                  <address className="not-italic">
                    <strong className="block text-(--bm-luz)">Endereço</strong>
                    {endereco.logradouro}
                    {endereco.bairro ? `, ${endereco.bairro}` : ""}, {endereco.cidade}/{endereco.uf}
                    {endereco.cep ? `, CEP ${endereco.cep}` : ""}
                  </address>
                </li>
              ) : null}
            </ul>
          </RevealItem>

          <RevealItem>
            <h2 className="text-h3 font-bold text-(--bm-champagne)">Abrangência</h2>
            <p className="mt-5 flex items-start gap-3">
              <Globo className={classeIcone} />
              <span>
                <strong className="block text-(--bm-luz)">
                  {contato.atendimentoOnline ? "Presencial e online" : "Presencial"}
                </strong>
                {endereco
                  ? `Atendimento presencial em ${endereco.cidade}/${endereco.uf}`
                  : "Atendimento presencial com hora marcada"}
                {contato.atendimentoOnline ? " e online em todo o Brasil." : "."}
              </span>
            </p>
            <nav aria-label="Rodapé" className="mt-6">
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex min-h-11 min-w-11 items-center font-semibold text-(--bm-luz-mid) transition-colors duration-300 ease-dvsy hover:text-(--bm-champagne)"
                    >
                      {item.rotulo}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </RevealItem>
        </RevealGroup>

        <Reveal>
          <p className="mt-14 border-y border-white/6 py-6 text-center leading-relaxed">
            {rodape.avisoOab}
          </p>
          <p className="mt-6 text-center text-micro">
            {ANO} {escritorio.nome}. Todos os direitos reservados.
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
