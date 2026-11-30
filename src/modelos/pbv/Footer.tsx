import { conteudo, linkWhatsApp, NAV, INSTAGRAM_URL, OAB } from "@/conteudo/carregar";
import { EnderecoEmail } from "@/ui/EnderecoEmail";
import { Email, Instagram, Mapa, WhatsApp } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Marca } from "@/ui/Marca";
import { Assinatura } from "./ui/Assinatura";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const classeLink =
  "link-regua inline-flex min-h-11 items-center gap-3 text-small text-hi transition-colors duration-300 hover:text-accent-hover";
const regua = { "--regua-offset": "0.6rem" } as React.CSSProperties;

/**
 * Rodapé grafite com a assinatura grande (ou o logotipo), a equipe com as
 * OABs (a seção de credenciais é a fonte; sem equipe, o advogado e a OAB),
 * contatos, endereço e o aviso da OAB.
 */
export function Footer() {
  const { contato, escritorio, rodape } = conteudo;
  const endereco = contato.endereco;
  const equipe =
    conteudo.secoes.find((s) => s.tipo === "credenciais")?.dados.itens.filter((p) => p.oab) ?? [];

  return (
    <footer
      id="rodape"
      data-grafite
      className="relative overflow-hidden border-t border-line pt-20 pb-10"
    >
      <div className="gutter relative z-10 mx-auto max-w-[1440px]">
        <RevealGroup className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr]">
          <RevealItem>
            {conteudo.imagens.logo ? (
              <Marca variante="rodape" sobreEscuro />
            ) : (
              <Assinatura variante="rodape" />
            )}
            <p className="mt-8 max-w-[44ch] text-small font-light text-mid">{rodape.descricao}</p>
            {equipe.length ? (
              <ul className="mt-6 flex flex-col gap-1.5">
                {equipe.map((p) => (
                  <li key={p.rotulo} className="text-small text-low">
                    <span className="font-semibold text-mid">{p.rotulo}</span> · {p.oab}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-small text-low">
                <span className="font-semibold text-mid">{escritorio.advogado.nome}</span> · {OAB}
              </p>
            )}
          </RevealItem>

          <RevealItem>
            <h2 className="micro tracking-[0.2em] text-[var(--pb-bronze)]">Contato</h2>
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
            <h2 className="micro tracking-[0.2em] text-[var(--pb-bronze)]">Escritório</h2>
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
              {contato.atendimentoOnline ? (
                <p className="mt-2">
                  {endereco ? "Atendimento presencial e online" : "Atendimento online"}
                </p>
              ) : null}
            </div>

            <nav aria-label="Rodapé" className="mt-8">
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="link-regua inline-flex min-h-11 min-w-11 items-center text-small text-low transition-colors duration-300 ease-dvsy hover:text-hi"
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
          <p className="mt-16 max-w-[92ch] border-t border-line pt-8 text-small font-light text-low">
            {rodape.avisoOab}
          </p>
          <p className="micro mt-6 tracking-[0.14em] text-low">
            {ANO} {escritorio.nome}. Todos os direitos reservados.
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
