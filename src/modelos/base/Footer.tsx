import { conteudo, INSTAGRAM_URL, linkWhatsApp, NAV, OAB } from "@/conteudo/carregar";
import { Email, Instagram, Mapa, WhatsApp } from "@/ui/Icones";
import { Marca } from "@/ui/Marca";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const classeLink = "link-regua inline-flex min-h-11 items-center gap-3 text-small text-hi";
const regua = { "--regua-offset": "0.6rem" } as React.CSSProperties;

export function Footer() {
  const { contato, escritorio, rodape } = conteudo;
  const endereco = contato.endereco;

  return (
    <footer id="rodape" className="gutter border-t border-line bg-canvas pt-16 pb-10">
      <div className="mx-auto max-w-[1440px]">
        <RevealGroup className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr]">
          <RevealItem>
            <Marca variante="rodape" sobreEscuro={conteudo.tema.id === "noturno"} />
            <p className="mt-6 max-w-[46ch] text-small text-mid">{rodape.descricao}</p>
            <p className="micro mt-6 text-low">
              {escritorio.advogado.nome}, {OAB}
            </p>
          </RevealItem>

          <RevealItem>
            <h2 className="micro text-low">Contato</h2>
            <ul className="mt-5 flex flex-col gap-4">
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
              {endereco ? (
                <address className="flex gap-3 not-italic">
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

            <nav aria-label="Rodapé" className="mt-8">
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="link-regua micro inline-flex min-h-11 items-center text-low transition-colors duration-300 ease-dvsy hover:text-hi"
                      style={{ "--regua-offset": "0.7rem" } as React.CSSProperties}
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
          <p className="mt-14 max-w-[92ch] border-t border-line pt-8 text-small text-low">
            {rodape.avisoOab}
          </p>
          <p className="micro mt-6 text-low">
            {ANO} {escritorio.nome}. Todos os direitos reservados.
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
