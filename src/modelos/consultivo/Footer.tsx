import type { CSSProperties } from "react";
import { conteudo, ID_HERO, INSTAGRAM_URL, linkWhatsApp, OAB } from "@/conteudo/carregar";
import { EnderecoEmail } from "@/ui/EnderecoEmail";
import { Instagram, WhatsApp } from "@/ui/Icones";
import { Marca } from "@/ui/Marca";
import { Linkedin } from "./ui/Icones";
import { Motor } from "./ui/Motor";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

function linhasDeAtendimento(): string[] {
  const { rodape, contato } = conteudo;
  if (rodape.atendimento?.length) return rodape.atendimento;
  return contato.atendimentoOnline ? ["Atendimento online"] : [];
}

/**
 * Rodapé claro em quatro colunas, linha legal e o nome curto do escritório
 * gigante na base, cortado pela borda. Quando a última seção é o contato, o
 * cartão escuro dele avança sobre o topo deste rodapé (cs-rodape--coberto).
 * Monta também o Motor, o único client de motion da página.
 */
export function Footer() {
  const { contato, escritorio, rodape } = conteudo;
  const coberto = conteudo.secoes.at(-1)?.tipo === "contato";
  const secoes = conteudo.navegacao.filter((item) => item.secao !== ID_HERO);
  const { endereco } = contato;
  const noturno = conteudo.tema.id === "noturno";

  return (
    <footer
      id="rodape"
      aria-label="Rodapé"
      className={`cs-rodape${coberto ? " cs-rodape--coberto" : ""}`}
    >
      <div className="cs-container">
        <div className="cs-rodape__grade">
          <div className="cs-rodape__marca">
            {conteudo.imagens.logo ? (
              <Marca variante="rodape" sobreEscuro={noturno} />
            ) : (
              <p className="cs-rodape__nome">{escritorio.nome}</p>
            )}
            <p>{rodape.descricao}</p>
          </div>

          <nav aria-label="Seções" className="cs-rodape__coluna">
            <h2 className="cs-rotulo">Navegação</h2>
            <ul>
              {secoes.map((item) => (
                <li key={item.secao}>
                  <a href={`#${item.secao}`} className="cs-rodape__link">
                    {item.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="cs-rodape__coluna">
            <h2 className="cs-rotulo">Contato</h2>
            <ul>
              <li>
                <a
                  href={linkWhatsApp("rodape")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cs-rodape__link"
                  aria-label={`WhatsApp ${contato.telefoneExibicao} (abre em nova aba)`}
                >
                  <WhatsApp />
                  <span>WhatsApp {contato.telefoneExibicao}</span>
                </a>
              </li>
              {contato.email ? (
                <li>
                  <a href={`mailto:${contato.email}`} className="cs-rodape__link">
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
                    className="cs-rodape__link"
                    aria-label={`Instagram ${contato.instagramUsuario} (abre em nova aba)`}
                  >
                    <Instagram />
                    <span>{contato.instagramUsuario}</span>
                  </a>
                </li>
              ) : null}
              {contato.linkedinUrl ? (
                <li>
                  <a
                    href={contato.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cs-rodape__link"
                    aria-label="LinkedIn (abre em nova aba)"
                  >
                    <Linkedin />
                    <span>LinkedIn</span>
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <div className="cs-rodape__coluna">
            <h2 className="cs-rotulo">Atendimento</h2>
            <ul>
              {linhasDeAtendimento().map((linha) => (
                <li key={linha} className="cs-rodape__linha">
                  {linha}
                </li>
              ))}
              {endereco ? (
                <li className="cs-rodape__linha">
                  {endereco.logradouro}
                  {endereco.bairro ? `, ${endereco.bairro}` : ""}
                  <br />
                  {endereco.cidade}/{endereco.uf}
                  {endereco.cep ? `, CEP ${endereco.cep}` : ""}
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="cs-rodape__legal">
          <div>
            <p>{rodape.avisoOab}</p>
            {rodape.privacidade ? <p>{rodape.privacidade}</p> : null}
          </div>
          <div className="cs-rodape__legal-dir">
            <p>
              © {ANO} {escritorio.nome}. {escritorio.advogado.nome}, {OAB}.
            </p>
            {rodape.credito ? (
              <p>
                {rodape.credito.texto}{" "}
                {rodape.credito.url ? (
                  <a href={rodape.credito.url} target="_blank" rel="noopener noreferrer">
                    {rodape.credito.nome}
                  </a>
                ) : (
                  rodape.credito.nome
                )}
              </p>
            ) : null}
          </div>
        </div>

        <div className="cs-assinatura" aria-hidden>
          <p style={{ "--cs-letras": Math.max(6, escritorio.nomeCurto.length) } as CSSProperties}>
            {escritorio.nomeCurto}
          </p>
        </div>
      </div>
      <Motor />
    </footer>
  );
}
