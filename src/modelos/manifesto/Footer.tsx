import { conteudo, INSTAGRAM_URL, linkWhatsApp, NAV, OAB } from "@/conteudo/carregar";
import { EnderecoEmail } from "@/ui/EnderecoEmail";
import { Marca } from "@/ui/Marca";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Palavras } from "./ui/Palavras";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const classeLink =
  "link-regua inline-flex min-h-11 items-center text-hi transition-colors duration-300 hover:text-[color:var(--mf-enfase)]";
const regua = { "--regua-offset": "0.55rem" } as React.CSSProperties;

/** Assinatura: o nome curto ocupa a largura (Archivo a 62%, caixa alta ≈ 0,45em por letra com os espaços, e folga). */
function tamanhoDaAssinatura(nome: string): string {
  const vw = Math.min(24, 92 / (Math.max(1, nome.length) * 0.48));
  return `clamp(3rem, ${vw.toFixed(2)}vw, 26rem)`;
}

/**
 * Rodapé como clímax tipográfico: colunas de contato e navegação em fios
 * finos, o aviso da OAB e, embaixo, o nome do escritório em wordmark de
 * largura inteira, cortado pela borda.
 */
export function Footer() {
  const { contato, escritorio, rodape } = conteudo;
  const endereco = contato.endereco;

  return (
    <footer
      id="rodape"
      className="mf-grao relative isolate overflow-hidden border-t border-line bg-carbon pt-20"
    >
      <div className="gutter relative z-10 mx-auto max-w-[1680px]">
        <RevealGroup className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <RevealItem>
            <span className="inline-flex">
              <Marca variante="rodape" sobreEscuro />
            </span>
            <p className="mt-8 max-w-[44ch] text-mid">{rodape.descricao}</p>
            <p className="mf-tecnico mt-6 text-low">
              {escritorio.advogado.nome} · {OAB}
            </p>
          </RevealItem>

          <RevealItem>
            <h2 className="mf-tecnico text-low">Contato</h2>
            <ul className="mt-5 flex flex-col gap-1">
              <li>
                <a
                  href={linkWhatsApp("rodape")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classeLink}
                  style={regua}
                >
                  WhatsApp {contato.telefoneExibicao}
                </a>
              </li>
              {contato.email ? (
                <li>
                  <a
                    href={`mailto:${contato.email}`}
                    className={`${classeLink} [overflow-wrap:anywhere]`}
                    style={regua}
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
                    style={regua}
                  >
                    {contato.instagramUsuario}
                  </a>
                </li>
              ) : null}
              {contato.linkedinUrl ? (
                <li>
                  <a
                    href={contato.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classeLink}
                    style={regua}
                  >
                    LinkedIn
                  </a>
                </li>
              ) : null}
            </ul>
          </RevealItem>

          <RevealItem>
            <h2 className="mf-tecnico text-low">Escritório</h2>
            <div className="mt-5 text-mid">
              {endereco ? (
                <address className="not-italic">
                  {endereco.logradouro}
                  {endereco.bairro ? `, ${endereco.bairro}` : ""}
                  <br />
                  {endereco.cidade}/{endereco.uf}
                  {endereco.cep ? `, CEP ${endereco.cep}` : ""}
                </address>
              ) : null}
              {contato.atendimentoOnline ? <p className="mt-2">Atendimento online</p> : null}
              {rodape.atendimento?.map((linha) => (
                <p key={linha} className="mt-2">
                  {linha}
                </p>
              ))}
            </div>
          </RevealItem>

          <RevealItem>
            <h2 className="mf-tecnico text-low">Navegação</h2>
            <nav aria-label="Rodapé" className="mt-3">
              <ul className="flex flex-col">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="link-regua inline-flex min-h-11 min-w-11 items-center text-mid transition-colors duration-300 ease-dvsy hover:text-hi"
                      style={regua}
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
          <div className="mt-16 grid gap-6 border-t border-line pt-8 lg:grid-cols-[2fr_1fr]">
            <div className="flex flex-col gap-4 text-small text-low">
              <p className="max-w-[92ch]">{rodape.avisoOab}</p>
              {rodape.privacidade ? <p className="max-w-[92ch]">{rodape.privacidade}</p> : null}
            </div>
            <div className="mf-tecnico flex flex-col gap-2 text-low lg:items-end lg:text-right">
              <p>
                {ANO} {escritorio.nome}
              </p>
              <p>Todos os direitos reservados</p>
              {rodape.credito ? (
                <p>
                  {rodape.credito.texto}{" "}
                  {rodape.credito.url ? (
                    <a
                      href={rodape.credito.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-regua inline-flex min-h-11 items-center text-mid hover:text-hi"
                    >
                      {rodape.credito.nome}
                    </a>
                  ) : (
                    rodape.credito.nome
                  )}
                </p>
              ) : null}
            </div>
          </div>
        </Reveal>

        <p
          aria-hidden
          className="mf-display mt-16 -mb-[0.16em] overflow-hidden text-center leading-[0.82] whitespace-nowrap text-hi select-none"
          style={{ fontSize: tamanhoDaAssinatura(escritorio.nomeCurto) }}
        >
          <Palavras texto={escritorio.nomeCurto} margem="0px" />
        </p>
      </div>
    </footer>
  );
}
