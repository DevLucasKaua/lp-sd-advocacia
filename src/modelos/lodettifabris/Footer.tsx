import { Marca } from "@/ui/Marca";
import { conteudo, INSTAGRAM_URL, linkWhatsApp, NAV, OAB } from "@/conteudo/carregar";
import { Email, Instagram, WhatsApp } from "@/ui/Icones";
import { LinkCaps } from "./ui/LinkCaps";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const classeIcone =
  "grid size-11 place-items-center rounded-cartao border border-invert/20 text-invert transition-colors duration-200 ease-out hover:border-invert hover:bg-invert hover:text-hi";

/**
 * Rodapé em tinta, sem animação de entrada: nome e descrição, ícones de
 * contato em caixas de 44px, navegação em caixa alta e, abaixo de uma régua,
 * o aviso da OAB com o crédito do ano.
 */
export function Footer() {
  const { contato, escritorio, rodape } = conteudo;

  return (
    <footer id="rodape" className="lf-banda gutter border-t border-invert/15 bg-hi py-10 md:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:items-start lg:justify-between lg:text-left">
          <div className="max-w-[46ch]">
            <Marca variante="rodape" sobreEscuro={conteudo.tema.id !== "noturno"} />
            <p className="sr-only">{escritorio.nome}</p>
            <p className="mt-3 text-small text-invert/70">{rodape.descricao}</p>
          </div>

          <ul className="flex items-center gap-3">
            <li>
              <a
                href={linkWhatsApp("rodape")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp: ${contato.telefoneExibicao}`}
                className={classeIcone}
              >
                <WhatsApp className="size-[18px]" />
              </a>
            </li>
            {contato.email ? (
              <li>
                <a
                  href={`mailto:${contato.email}`}
                  aria-label={`E-mail: ${contato.email}`}
                  className={classeIcone}
                >
                  <Email className="size-[18px]" />
                </a>
              </li>
            ) : null}
            {INSTAGRAM_URL ? (
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram: ${contato.instagramUsuario}`}
                  className={classeIcone}
                >
                  <Instagram className="size-[18px]" />
                </a>
              </li>
            ) : null}
          </ul>

          <nav aria-label="Rodapé">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1 lg:justify-end">
              {NAV.map((item) => (
                <li key={item.href}>
                  <LinkCaps href={item.href} className="text-invert">
                    {item.rotulo}
                  </LinkCaps>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-invert/15 pt-6 text-center lg:text-left">
          <p className="mx-auto max-w-[92ch] text-small text-invert/70 lg:mx-0">
            {rodape.avisoOab}
          </p>
          <div className="mt-5 flex flex-col gap-1 text-small text-invert/70 md:flex-row md:justify-between md:gap-6">
            <p>
              {ANO} {escritorio.nome}. Todos os direitos reservados.
            </p>
            <p>
              {escritorio.advogado.nome}, {OAB}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
