import { conteudo, INSTAGRAM_URL, linkWhatsApp, NAV, OAB } from "@/conteudo/carregar";
import { Email, Instagram, Mapa, WhatsApp } from "@/ui/Icones";
import { Marca } from "@/ui/Marca";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const classeLink =
  "link-regua inline-flex min-h-11 items-center gap-3 text-small text-hi transition-colors duration-300 ease-dvsy";
const regua = { "--regua-offset": "0.6rem" } as React.CSSProperties;

/**
 * Rodapé na tinta: marca, descrição e ano numa linha; contato e navegação
 * abaixo; o aviso da OAB fecha. A faixa escura troca os tokens por dentro,
 * então a Marca e os links do motor saem em creme sem ajuste.
 */
export function Footer() {
  const { contato, escritorio, rodape } = conteudo;
  const endereco = contato.endereco;

  return (
    <footer id="rodape" className="ls-escuro py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col items-start gap-6 border-b border-line pb-10 md:flex-row md:items-center md:justify-between">
            <Marca variante="rodape" sobreEscuro={conteudo.tema.id !== "noturno"} />
            <p className="max-w-[52ch] text-small text-mid md:text-center">{rodape.descricao}</p>
            <p className="micro text-low">
              {ANO} {escritorio.nome}
            </p>
          </div>
        </Reveal>

        <RevealGroup className="grid gap-10 pt-10 md:grid-cols-3">
          <RevealItem>
            <h2 className="micro text-low">Contato</h2>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <a
                  href={linkWhatsApp("rodape")}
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
              ) : null}
            </ul>
          </RevealItem>

          <RevealItem>
            <h2 className="micro text-low">Escritório</h2>
            <div className="mt-5 text-small text-mid">
              <p className="micro text-hi">
                {escritorio.advogado.nome}, {OAB}
              </p>
              {endereco ? (
                <address className="mt-4 flex gap-3 not-italic">
                  <Mapa className="mt-1 size-4 shrink-0 text-mid" />
                  <span>
                    {endereco.logradouro}
                    {endereco.bairro ? `, ${endereco.bairro}` : ""}
                    <br />
                    {endereco.cidade}/{endereco.uf}
                    {endereco.cep ? `, CEP ${endereco.cep}` : ""}
                  </span>
                </address>
              ) : null}
              {contato.atendimentoOnline ? (
                <p className="mt-2">Atendimento online em todo o Brasil</p>
              ) : null}
            </div>
          </RevealItem>

          <RevealItem>
            <h2 className="micro text-low">Navegação</h2>
            <nav aria-label="Rodapé" className="mt-5">
              <ul className="flex flex-col gap-1">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="link-regua inline-flex min-h-11 items-center font-display text-lead text-hi transition-opacity duration-300 ease-dvsy hover:opacity-70"
                      style={{ "--regua-offset": "0.4rem" } as React.CSSProperties}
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
          <p className="mt-12 max-w-[92ch] border-t border-line pt-8 text-small text-low">
            {rodape.avisoOab}
          </p>
          <p className="micro mt-6 text-low">Todos os direitos reservados.</p>
        </Reveal>
      </div>
    </footer>
  );
}
