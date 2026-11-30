import { conteudo, INSTAGRAM_URL, linkWhatsApp, NAV, OAB } from "@/conteudo/carregar";
import { EnderecoEmail } from "@/ui/EnderecoEmail";
import { Marca } from "@/ui/Marca";
import { Lote } from "./ui/Lote";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const classeLink =
  "inline-flex min-h-11 min-w-11 items-center text-[1.0625rem] text-hi transition-opacity duration-300 ease-dvsy hover:opacity-70 [overflow-wrap:anywhere]";

/**
 * Rodapé no lote de grafite (escuro em todos os temas): marca, descrição,
 * canais e seções, o aviso da OAB por inteiro e a linha de assinatura.
 */
export function Footer() {
  const { contato, escritorio, rodape } = conteudo;
  const end = contato.endereco;
  return (
    <footer id="rodape">
      <Lote cor="grafite" sulco={0} className="gutter pt-20 pb-10 md:pt-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-6">
              <Marca
                variante="rodape"
                sobreEscuro
                className="text-[clamp(1.5rem,1.1rem+1.5vw,2.4rem)]! whitespace-normal! [overflow-wrap:anywhere]"
              />
              <p className="mt-8 max-w-[44ch] text-body text-mid">{rodape.descricao}</p>
            </div>

            <div className="md:col-span-3 md:col-start-7">
              <h2 className="ch-rotulo text-low">Canais</h2>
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
              <h2 className="ch-rotulo text-low">Seções</h2>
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
          </div>

          <div className="mt-16 border-t border-line pt-6">
            <p className="max-w-[96ch] text-[1.0625rem] leading-relaxed text-mid">
              {rodape.avisoOab}
            </p>
            {rodape.privacidade ? (
              <p className="mt-4 max-w-[96ch] text-[1.0625rem] leading-relaxed text-mid">
                {rodape.privacidade}
              </p>
            ) : null}
            <div className="mt-10 flex flex-col gap-x-8 gap-y-2 text-[1.0625rem] text-low md:flex-row md:flex-wrap md:items-center">
              <span className="text-hi">{escritorio.nome}</span>
              <span>
                {escritorio.advogado.nome}, {OAB}
              </span>
              <span>{ANO}. Todos os direitos reservados.</span>
              {rodape.credito ? (
                <span>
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
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </Lote>
    </footer>
  );
}
