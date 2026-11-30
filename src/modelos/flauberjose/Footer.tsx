import { Marca } from "@/ui/Marca";
import { conteudo, INSTAGRAM_URL, linkWhatsApp, NAV, OAB, urlMapa } from "@/conteudo/carregar";
import { Email, Instagram, Mapa, WhatsApp } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const classeLink =
  "link-regua inline-flex min-h-11 min-w-11 items-center gap-3 text-small text-(--color-tinta-hi) transition-colors duration-300 ease-dvsy";
const regua = { "--regua-offset": "0.6rem" } as React.CSSProperties;

/**
 * Rodapé em tinta, fechando a página no mesmo tom do contato. A marca entra
 * como nome em Petrona: o logotipo do cliente é feito para o papel do
 * cabeçalho e não tem versão para fundo escuro.
 */
export function Footer() {
  const { contato, escritorio, rodape } = conteudo;
  const endereco = contato.endereco;

  return (
    <footer
      id="rodape"
      data-tom="tinta"
      className="gutter border-t border-(--color-tinta-linha) bg-(--color-tinta) pt-16 pb-10"
    >
      <div className="mx-auto max-w-6xl">
        <RevealGroup className="grid gap-12 md:grid-cols-3">
          <RevealItem>
            <Marca variante="rodape" sobreEscuro />
            <p className="mt-5 max-w-[46ch] text-small text-(--color-tinta-mid)">
              {rodape.descricao}
            </p>
            <p className="mt-5 text-[13px] tracking-[0.06em] text-(--color-tinta-mid)">
              {escritorio.advogado.nome}, {OAB}
            </p>
          </RevealItem>

          <RevealItem>
            <h2 className="text-[13px] font-semibold tracking-[0.14em] text-(--color-tinta-mid) uppercase">
              Navegação
            </h2>
            <nav aria-label="Rodapé" className="mt-4">
              <ul className="flex flex-col gap-1">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={classeLink} style={regua}>
                      {item.rotulo}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </RevealItem>

          <RevealItem>
            <h2 className="text-[13px] font-semibold tracking-[0.14em] text-(--color-tinta-mid) uppercase">
              Contato
            </h2>
            <ul className="mt-4 flex flex-col gap-2">
              <li>
                <a
                  href={linkWhatsApp("rodape")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classeLink}
                  style={regua}
                >
                  <WhatsApp className="size-4 shrink-0 text-(--color-tinta-mid)" />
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
                    <Email className="size-4 shrink-0 text-(--color-tinta-mid)" />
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
                    <Instagram className="size-4 shrink-0 text-(--color-tinta-mid)" />
                    {contato.instagramUsuario}
                  </a>
                </li>
              ) : null}
              {endereco ? (
                <li>
                  <a
                    href={urlMapa(`${endereco.logradouro}, ${endereco.cidade} ${endereco.uf}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${classeLink} items-start py-2`}
                    style={regua}
                  >
                    <Mapa className="mt-1 size-4 shrink-0 text-(--color-tinta-mid)" />
                    <span>
                      {endereco.cidade}, {endereco.uf}
                      {contato.atendimentoOnline ? ". Atendimento presencial e online" : ""}
                    </span>
                  </a>
                </li>
              ) : contato.atendimentoOnline ? (
                <li className="inline-flex min-h-11 min-w-11 items-center gap-3 text-small text-(--color-tinta-hi)">
                  <Mapa className="size-4 shrink-0 text-(--color-tinta-mid)" />
                  Atendimento online em todo o Brasil
                </li>
              ) : null}
            </ul>
          </RevealItem>
        </RevealGroup>

        <Reveal>
          <div className="mt-14 border-t border-(--color-tinta-linha) pt-8">
            <p className="max-w-[90ch] text-[13px] leading-[1.55] text-(--color-tinta-mid)">
              {rodape.avisoOab}
            </p>
            <p className="mt-6 text-[13px] text-(--color-tinta-mid)">
              {ANO} {escritorio.nome}. Todos os direitos reservados.
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
