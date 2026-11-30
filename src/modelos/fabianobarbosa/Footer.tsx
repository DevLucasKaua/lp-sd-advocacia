import { conteudo, INSTAGRAM_URL, linkWhatsApp, NAV, OAB } from "@/conteudo/carregar";
import { Email, Instagram, Mapa, WhatsApp } from "@/ui/Icones";
import { Marca } from "@/ui/Marca";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const classeLink =
  "group inline-flex min-h-11 min-w-11 items-center gap-3 text-small text-mid transition-colors duration-300 ease-dvsy hover:text-hi";
const classeIcone =
  "size-[18px] shrink-0 text-low transition-colors duration-300 ease-dvsy group-hover:text-hi";

/**
 * Rodapé da origem: marca e descrição em duas colunas, contato e navegação
 * em listas, depois o registro profissional, o aviso legal e o ano.
 */
export function Footer() {
  const { contato, escritorio, rodape } = conteudo;
  const endereco = contato.endereco;

  return (
    <footer id="rodape" className="border-t border-line bg-canvas">
      <div className="gutter mx-auto max-w-7xl py-14 sm:py-16">
        <RevealGroup className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <RevealItem className="lg:col-span-2">
            <Marca variante="rodape" sobreEscuro />
            <p className="mt-6 max-w-sm text-small font-light text-low">{rodape.descricao}</p>
          </RevealItem>

          <RevealItem>
            <h2 className="micro text-hi">Contato</h2>
            <ul className="mt-4 flex flex-col gap-1">
              <li>
                <a
                  href={linkWhatsApp("rodape")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${classeLink} hover:text-accent`}
                >
                  <WhatsApp className={`${classeIcone} group-hover:text-accent`} />
                  {contato.telefoneExibicao}
                </a>
              </li>
              {contato.email ? (
                <li>
                  <a
                    href={`mailto:${contato.email}`}
                    className={`${classeLink} [overflow-wrap:anywhere]`}
                  >
                    <Email className={classeIcone} />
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
                    <Instagram className={classeIcone} />
                    {contato.instagramUsuario}
                  </a>
                </li>
              ) : null}
              {endereco ? (
                <li>
                  <address className="flex min-h-11 items-start gap-3 py-2.5 text-small text-low not-italic">
                    <Mapa className="mt-1 size-[18px] shrink-0" />
                    <span>
                      {endereco.logradouro}
                      {endereco.bairro ? `, ${endereco.bairro}` : ""}
                      <br />
                      {endereco.cidade}/{endereco.uf}
                      {endereco.cep ? `, CEP ${endereco.cep}` : ""}
                    </span>
                  </address>
                </li>
              ) : null}
              {contato.atendimentoOnline ? (
                <li className="flex min-h-11 items-center text-small text-low">
                  Atendimento online em todo o Brasil
                </li>
              ) : null}
            </ul>
          </RevealItem>

          <RevealItem>
            <h2 className="micro text-hi">Navegação</h2>
            <nav aria-label="Rodapé" className="mt-4">
              <ul className="flex flex-col">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex min-h-11 min-w-11 items-center text-small text-mid transition-colors duration-300 ease-dvsy hover:text-hi"
                    >
                      {item.rotulo}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </RevealItem>
        </RevealGroup>

        <Reveal className="mt-14 border-t border-line pt-8">
          <p className="text-small text-mid">
            <strong className="font-medium text-hi">{escritorio.advogado.nome}</strong>,{" "}
            {escritorio.advogado.tratamento.toLowerCase()}, {OAB}.
          </p>
          <p className="mt-5 max-w-4xl text-small text-low">{rodape.avisoOab}</p>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 text-micro text-low sm:flex-row sm:items-center">
            <p>
              {ANO} {escritorio.nome}. Todos os direitos reservados.
            </p>
            <p>{OAB}</p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
