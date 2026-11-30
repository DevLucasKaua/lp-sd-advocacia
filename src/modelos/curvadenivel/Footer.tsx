import { conteudo, INSTAGRAM_URL, linkWhatsApp, NAV, OAB } from "@/conteudo/carregar";
import { EnderecoEmail } from "@/ui/EnderecoEmail";
import { Marca } from "@/ui/Marca";
import { sementeDe } from "./ui/indice";
import { Relevo } from "./ui/Relevo";
import { Reveal } from "./ui/Revela";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const classeLink =
  "inline-flex min-h-11 min-w-11 items-center text-[1rem] text-hi transition-opacity duration-300 ease-dvsy hover:opacity-70 [overflow-wrap:anywhere]";

/**
 * Rodapé na mata, como a margem inferior de uma carta: o relevo do
 * escritório esmaecendo no alto, marca, canais, índice das seções e o
 * quadro de legenda no pé (escritório, OAB, ano), com o aviso da OAB por
 * inteiro.
 */
export function Footer() {
  const { contato, escritorio, rodape } = conteudo;
  const end = contato.endereco;

  return (
    <footer
      id="rodape"
      data-inverso
      className="gutter relative overflow-hidden pt-24 pb-10 md:pt-36"
    >
      <Relevo
        semente={sementeDe("rodape")}
        linhas={7}
        elevacoes={4}
        proporcao={3}
        malha={60}
        className="absolute inset-x-0 top-0 h-56 w-full [mask-image:linear-gradient(to_bottom,black,transparent)] md:h-72"
      />
      <div className="relative mx-auto max-w-[1440px]">
        <Reveal className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <Marca
              variante="rodape"
              sobreEscuro
              className="text-[clamp(1.375rem,1rem+1.4vw,2.25rem)]! whitespace-normal! [overflow-wrap:anywhere]"
            />
            <p className="mt-8 max-w-[44ch] text-body text-mid">{rodape.descricao}</p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h2 className="cn-mono text-low">Canais</h2>
            <ul className="mt-4 flex flex-col">
              <li>
                <a
                  href={linkWhatsApp("rodape")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classeLink}
                >
                  WhatsApp {contato.telefoneExibicao}
                </a>
              </li>
              {contato.email ? (
                <li>
                  <a href={`mailto:${contato.email}`} className={classeLink}>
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
                  >
                    LinkedIn
                  </a>
                </li>
              ) : null}
            </ul>
            {end || rodape.atendimento?.length ? (
              <div className="mt-6 text-body text-mid">
                {end ? (
                  <address className="not-italic">
                    {end.logradouro}
                    {end.bairro ? `, ${end.bairro}` : ""}
                    <br />
                    {end.cidade}/{end.uf}
                  </address>
                ) : null}
                {rodape.atendimento?.map((linha) => (
                  <p key={linha}>{linha}</p>
                ))}
              </div>
            ) : null}
          </div>

          <nav aria-label="Rodapé" className="md:col-span-3 md:col-start-10">
            <h2 className="cn-mono text-low">Seções</h2>
            <ul className="mt-4 flex flex-col">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={classeLink}>
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>

        <Reveal className="mt-16 border-t border-line pt-6">
          <p className="max-w-[96ch] text-[1.0625rem] leading-relaxed text-mid">
            {rodape.avisoOab}
          </p>
          {rodape.privacidade ? (
            <p className="mt-4 max-w-[96ch] text-[1.0625rem] leading-relaxed text-mid">
              {rodape.privacidade}
            </p>
          ) : null}
          <dl className="cn-mono mt-10 grid gap-x-8 gap-y-3 text-low sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="sr-only">Escritório</dt>
              <dd className="text-hi">{escritorio.nome}</dd>
            </div>
            <div>
              <dt className="sr-only">Responsável</dt>
              <dd>
                {escritorio.advogado.nome}, {OAB}
              </dd>
            </div>
            <div>
              <dt className="sr-only">Ano</dt>
              <dd>{ANO}. Todos os direitos reservados.</dd>
            </div>
            {rodape.credito ? (
              <div>
                <dt className="sr-only">Crédito</dt>
                <dd>
                  {rodape.credito.texto}{" "}
                  {rodape.credito.url ? (
                    <a
                      href={rodape.credito.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center text-hi transition-opacity duration-300 ease-dvsy hover:opacity-70"
                    >
                      {rodape.credito.nome}
                    </a>
                  ) : (
                    rodape.credito.nome
                  )}
                </dd>
              </div>
            ) : null}
          </dl>
        </Reveal>
      </div>
    </footer>
  );
}
