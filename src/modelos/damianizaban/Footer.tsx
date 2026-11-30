import { conteudo, INSTAGRAM_URL, linkWhatsApp, NAV, OAB } from "@/conteudo/carregar";
import { Email, Instagram, WhatsApp } from "@/ui/Icones";
import { Marca } from "@/ui/Marca";
import { Reveal } from "@/ui/Reveal";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const classeContato =
  "inline-flex min-h-11 min-w-11 items-center gap-2.5 text-small text-hi/85 transition-colors duration-200 hover:text-hi";

/**
 * Rodapé escuro compacto: marca, navegação e contatos numa linha; aviso da
 * OAB, identificação da advogada e créditos abaixo, separados por fio.
 */
export function Footer() {
  const { contato, escritorio, rodape } = conteudo;

  return (
    <footer id="rodape" data-escuro="" className="bg-carbon py-12 text-mid">
      <Reveal className="gutter mx-auto flex max-w-6xl flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
        <div className="marca-invertida flex min-h-11 items-center">
          <Marca variante="rodape" sobreEscuro={conteudo.tema.id === "noturno"} />
        </div>

        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="micro inline-flex min-h-11 min-w-11 items-center justify-center text-hi/70 transition-colors duration-200 hover:text-hi"
                >
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex flex-col items-center gap-1 md:items-end">
          <li>
            <a
              href={linkWhatsApp("rodape")}
              target="_blank"
              rel="noopener noreferrer"
              className={classeContato}
            >
              <WhatsApp className="size-4 shrink-0" />
              {contato.telefoneExibicao}
            </a>
          </li>
          {contato.email ? (
            <li>
              <a
                href={`mailto:${contato.email}`}
                className={`${classeContato} [overflow-wrap:anywhere]`}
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
                className={classeContato}
              >
                <Instagram className="size-4 shrink-0" />
                {contato.instagramUsuario}
              </a>
            </li>
          ) : null}
        </ul>
      </Reveal>

      <div className="gutter mx-auto mt-10 max-w-6xl border-t border-line pt-8 text-center md:text-left">
        <p className="mx-auto max-w-[85ch] text-small text-low md:mx-0">{rodape.descricao}</p>
        <p className="mx-auto mt-4 max-w-[85ch] text-small text-low md:mx-0">{rodape.avisoOab}</p>
        <p className="micro mt-6 text-low">
          {escritorio.advogado.nome}, {OAB}
        </p>
        <p className="micro mt-2 text-low">
          {ANO} {escritorio.nome}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
