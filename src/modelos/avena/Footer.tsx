import { conteudo, INSTAGRAM_URL, linkWhatsApp, NAV, OAB } from "@/conteudo/carregar";
import { EnderecoEmail } from "@/ui/EnderecoEmail";
import { Email, Instagram, WhatsApp } from "@/ui/Icones";
import { inicialDoEscritorio } from "./ui/inicial";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const classeLink =
  "link-regua inline-flex min-h-11 min-w-11 items-center gap-3 text-[0.95rem] text-mid transition-colors duration-300 ease-dvsy hover:text-hi [overflow-wrap:anywhere]";

/**
 * Rodapé em veludo com a moldura "nome · inicial · Advocacia" no topo e
 * "Advocacia // ano" embaixo. O responsável técnico aparece com a OAB, em
 * segundo plano em relação à marca.
 */
export function Footer() {
  const { contato, escritorio, rodape } = conteudo;
  const end = contato.endereco;
  return (
    <footer
      id="rodape"
      data-tom="veludo"
      className="gutter border-t border-line bg-carbon pt-14 pb-10 text-mid"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 border-b border-line pb-8">
          <p className="text-[0.85rem] font-semibold text-hi [overflow-wrap:anywhere]">
            {escritorio.nomeCurto}
          </p>
          <span aria-hidden className="font-display text-[2.6rem] leading-none text-hi">
            {inicialDoEscritorio()}
          </span>
          <p className="text-right text-[0.85rem] font-semibold text-hi">Advocacia</p>
        </div>

        <div className="grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="max-w-[44ch] text-[0.95rem] leading-relaxed">{rodape.descricao}</p>
            <p className="mt-5 text-[0.9rem] text-low">
              {escritorio.advogado.tratamento} responsável: {escritorio.advogado.nome}, {OAB}
            </p>
            {end ? (
              <p className="mt-3 text-[0.9rem] text-low">
                {end.logradouro}
                {end.bairro ? `, ${end.bairro}` : ""}, {end.cidade}/{end.uf}
              </p>
            ) : null}
          </div>

          <nav aria-label="Rodapé">
            <ul className="flex flex-col">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={classeLink}
                    style={{ "--regua-offset": "0.6rem" } as React.CSSProperties}
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex flex-col">
            <li>
              <a
                href={linkWhatsApp("rodape")}
                target="_blank"
                rel="noopener noreferrer"
                className={classeLink}
                style={{ "--regua-offset": "0.6rem" } as React.CSSProperties}
              >
                <WhatsApp className="size-4 shrink-0" />
                {contato.telefoneExibicao}
              </a>
            </li>
            {contato.email ? (
              <li>
                <a
                  href={`mailto:${contato.email}`}
                  className={classeLink}
                  style={{ "--regua-offset": "0.6rem" } as React.CSSProperties}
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
                  style={{ "--regua-offset": "0.6rem" } as React.CSSProperties}
                >
                  <Instagram className="size-4 shrink-0" />
                  {contato.instagramUsuario}
                </a>
              </li>
            ) : null}
          </ul>
        </div>

        <p className="max-w-[92ch] border-t border-line pt-8 text-[0.9rem] leading-relaxed text-low">
          {rodape.avisoOab}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[0.85rem] text-low">
          <p>
            {ANO} {escritorio.nome}. Todos os direitos reservados.
          </p>
          <p>
            Advocacia <span aria-hidden>{"//"}</span> {ANO}
          </p>
        </div>
      </div>
    </footer>
  );
}
