import { conteudo, ID_HERO, INSTAGRAM_URL, linkWhatsApp, NAV, OAB } from "@/conteudo/carregar";
import { Email, Instagram, WhatsApp } from "@/ui/Icones";
import { Marca } from "@/ui/Marca";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { SetaCima } from "./ui/Icones";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const LINK =
  "inline-flex min-h-11 items-center gap-2 font-sans text-body font-medium text-hi underline-offset-4 transition-colors duration-300 ease-dvsy hover:text-mid hover:underline";

/**
 * Rodapé claro em duas colunas: marca, descrição e canais à esquerda; aviso
 * da OAB à direita. A linha final junta a assinatura em mono e o "voltar ao
 * topo" no mesmo eixo.
 */
export function Footer() {
  const { contato, escritorio, rodape } = conteudo;
  const endereco = contato.endereco;

  return (
    <footer id="rodape" className="border-t border-line bg-canvas">
      <div className="gutter mx-auto max-w-[1200px] py-[clamp(2.75rem,1.5rem+3.5vw,4rem)]">
        <RevealGroup className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-16">
          <RevealItem className="flex flex-col gap-4">
            <Marca variante="rodape" sobreEscuro={conteudo.tema.id === "noturno"} />
            <p className="max-w-[40ch] text-body text-mid">{rodape.descricao}</p>
            {endereco ? (
              <address className="max-w-[34ch] text-small text-mid not-italic wrap-anywhere">
                {endereco.logradouro}
                {endereco.bairro ? `, ${endereco.bairro}` : ""}, {endereco.cidade}/{endereco.uf}
                {endereco.cep ? `, CEP ${endereco.cep}` : ""}
              </address>
            ) : null}
            {contato.atendimentoOnline ? (
              <p className="text-small text-mid">Atendimento online em todo o Brasil</p>
            ) : null}
            <ul className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-1">
              <li>
                <a
                  href={linkWhatsApp("rodape")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK}
                >
                  <WhatsApp className="size-4 shrink-0" />
                  {contato.telefoneExibicao}
                </a>
              </li>
              {INSTAGRAM_URL ? (
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK}
                  >
                    <Instagram className="size-4 shrink-0" />
                    Instagram
                  </a>
                </li>
              ) : null}
              {contato.email ? (
                <li>
                  <a href={`mailto:${contato.email}`} className={`${LINK} wrap-anywhere`}>
                    <Email className="size-4 shrink-0" />
                    <EnderecoEmail email={contato.email} />
                  </a>
                </li>
              ) : null}
            </ul>
          </RevealItem>

          <RevealItem className="flex max-w-[62ch] flex-col gap-4">
            <p className="text-small text-mid">{rodape.avisoOab}</p>
            <p className="font-mono text-micro tracking-[0.02em] text-low">
              {escritorio.advogado.nome}, {OAB}
            </p>
            <nav aria-label="Rodapé" className="mt-2">
              <ul className="flex flex-wrap gap-x-6 gap-y-1">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex min-h-11 min-w-11 items-center font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-mid transition-colors duration-300 ease-dvsy hover:text-hi"
                    >
                      {item.rotulo}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </RevealItem>
        </RevealGroup>

        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="font-mono text-micro tracking-[0.02em] text-low">
            {ANO} {escritorio.nome}. Todos os direitos reservados.
          </p>
          <a
            href={`#${ID_HERO}`}
            aria-label="Voltar ao topo da página"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-hi transition-colors duration-300 ease-dvsy hover:border-line-2 hover:bg-panel"
          >
            <SetaCima className="size-4" />
          </a>
        </Reveal>
      </div>
    </footer>
  );
}
