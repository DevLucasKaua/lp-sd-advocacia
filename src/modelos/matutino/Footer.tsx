import { conteudo, INSTAGRAM_URL, linkWhatsApp, NAV, OAB } from "@/conteudo/carregar";
import { EnderecoEmail } from "@/ui/EnderecoEmail";
import { Email, Instagram, Mapa, WhatsApp } from "@/ui/Icones";
import { Marca } from "@/ui/Marca";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Palavras } from "./ui/Palavras";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const classeLink =
  "link-regua inline-flex min-h-11 items-center gap-3 text-small text-hi transition-colors duration-300 hover:text-accent-hover";
const regua = { "--regua-offset": "0.6rem" } as React.CSSProperties;

export function Footer() {
  const { contato, escritorio, rodape } = conteudo;
  const endereco = contato.endereco;

  return (
    <footer
      id="rodape"
      className="mt-grao relative isolate overflow-hidden border-t border-line bg-carbon pt-20 pb-10"
    >
      <div className="gutter relative z-10 mx-auto max-w-[1500px]">
        <RevealGroup className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr]">
          <RevealItem>
            <span className="inline-flex">
              <Marca variante="rodape" sobreEscuro />
            </span>
            <p className="mt-8 max-w-[44ch] text-small text-mid">{rodape.descricao}</p>
            <p className="micro mt-6 text-low">
              {escritorio.advogado.nome} · {OAB}
            </p>
          </RevealItem>

          <RevealItem>
            <h2 className="micro text-low">Contato</h2>
            <ul className="mt-5 flex flex-col gap-2">
              <li>
                <a
                  href={linkWhatsApp("rodape")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classeLink}
                  style={regua}
                >
                  <WhatsApp className="size-4 shrink-0 text-low" />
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
                    <Email className="size-4 shrink-0 text-low" />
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
                    <Instagram className="size-4 shrink-0 text-low" />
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
                  <Mapa className="mt-1 size-4 shrink-0 text-low" />
                  <span>
                    {endereco.logradouro}
                    {endereco.bairro ? `, ${endereco.bairro}` : ""}
                    <br />
                    {endereco.cidade}/{endereco.uf}
                    {endereco.cep ? `, CEP ${endereco.cep}` : ""}
                  </span>
                </address>
              ) : null}
              {contato.atendimentoOnline ? <p className="mt-2">Atendimento online</p> : null}
            </div>

            <nav aria-label="Rodapé" className="mt-8">
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="link-regua micro inline-flex min-h-11 min-w-11 items-center text-low transition-colors duration-300 ease-dvsy hover:text-hi"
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
          <p className="mt-16 max-w-[92ch] border-t border-line pt-8 text-small text-low">
            {rodape.avisoOab}
          </p>
          <p className="micro mt-6 text-low">
            {ANO} {escritorio.nome}. Todos os direitos reservados.
          </p>
        </Reveal>

        {/* Assinatura gigante em prata, cortada pela borda de baixo. O tamanho
            acompanha o comprimento do nome (Tenor Sans em caixa alta ≈ 0,72em
            por letra): nome longo encolhe em vez de ser cortado na lateral
            ("PRADO VASCONCELO…", teste da F12). */}
        <p
          aria-hidden
          className="mt-14 -mb-[0.32em] overflow-hidden font-display leading-none whitespace-nowrap uppercase opacity-90 select-none"
          style={{ fontSize: tamanhoDaAssinatura(escritorio.nomeCurto) }}
        >
          <Palavras texto={escritorio.nomeCurto} classePalavra="mt-prata" />
        </p>
      </div>
    </footer>
  );
}

/** Fonte da assinatura: até 8,4vw (o desenho da origem), menor quando o nome
    não caberia em ~86vw; mínimo 2rem e máximo 9,6rem, como antes. */
function tamanhoDaAssinatura(nome: string): string {
  const vw = Math.min(8.4, 86 / (Math.max(1, nome.length) * 0.72));
  return `clamp(2rem, ${vw.toFixed(2)}vw, 9.6rem)`;
}
