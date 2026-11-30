import { conteudo, INSTAGRAM_URL, linkWhatsApp, NAV, OAB } from "@/conteudo/carregar";
import { Email, Instagram, Mapa, WhatsApp } from "@/ui/Icones";
import { Marca } from "@/ui/Marca";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Selo } from "./ui/Selo";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const classeLink =
  "link-regua inline-flex min-h-11 items-center gap-3 text-small text-(--kb-luz) transition-colors hover:text-white";
const regua = { "--regua-offset": "0.6rem" } as React.CSSProperties;

/**
 * Rodapé na ameixa mais funda da origem: marca com o selo, contatos, endereço,
 * menu e o aviso da OAB, que a origem não tinha e o motor exige.
 */
export function Footer() {
  const { contato, escritorio, rodape } = conteudo;
  const endereco = contato.endereco;

  return (
    <footer id="rodape" className="gutter bg-(--kb-banda-funda) pt-16 pb-10 text-(--kb-luz-mid)">
      <div className="mx-auto max-w-[1180px]">
        <RevealGroup className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr]">
          <RevealItem>
            <div className="kb-marca-clara flex items-center gap-4">
              <Marca variante="rodape" />
            </div>
            <p className="mt-6 max-w-[46ch] text-small text-(--kb-luz-mid)">{rodape.descricao}</p>
            <p className="mt-6 flex items-center gap-3 font-display text-[0.8rem] tracking-[0.14em] text-(--kb-luz-mid) uppercase">
              <Selo className="h-5 w-8 shrink-0 text-(--kb-selo-escuro)" />
              {escritorio.advogado.nome}, {OAB}
            </p>
          </RevealItem>

          <RevealItem>
            <h2 className="font-display text-[0.8rem] tracking-[0.14em] text-(--kb-destaque-claro) uppercase">
              Contato
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <a
                  href={linkWhatsApp("rodape")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classeLink}
                  style={regua}
                >
                  <WhatsApp className="size-4 shrink-0" />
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
                    <Email className="size-4 shrink-0" />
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
                    <Instagram className="size-4 shrink-0" />
                    {contato.instagramUsuario}
                  </a>
                </li>
              ) : null}
            </ul>
          </RevealItem>

          <RevealItem>
            <h2 className="font-display text-[0.8rem] tracking-[0.14em] text-(--kb-destaque-claro) uppercase">
              Escritório
            </h2>
            <div className="mt-5 text-small">
              {endereco ? (
                <address className="flex gap-3 text-(--kb-luz) not-italic">
                  <Mapa className="mt-1 size-4 shrink-0" />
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

            <nav aria-label="Rodapé" className="mt-6">
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="link-regua inline-flex min-h-11 min-w-11 items-center text-small text-(--kb-luz-mid) transition-colors duration-300 ease-dvsy hover:text-white"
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
          <p className="mt-14 max-w-[92ch] border-t border-white/12 pt-8 text-small text-(--kb-luz-mid)">
            {rodape.avisoOab}
          </p>
          <p className="mt-6 text-small text-(--kb-luz-mid)">
            © {ANO} {escritorio.nome}. Todos os direitos reservados.
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
