import { conteudo, ID_HERO, INSTAGRAM_URL, linkWhatsApp } from "@/conteudo/carregar";
import { EnderecoEmail } from "@/ui/EnderecoEmail";
import { Instagram, WhatsApp } from "@/ui/Icones";
import { Linkedin } from "./ui/IconeLinkedin";
import { metaMarca, nomeMarca } from "./ui/marca";
import { MotorRolagem } from "./ui/MotorRolagem";
import { Revelador } from "./ui/Revelador";
import { VoltarTopo } from "./ui/VoltarTopo";

/** Carimbado no build, que é quando a página muda de fato. */
const ANO = new Date().getFullYear();

const ARIA_WHATS = "Conversar com o escritório pelo WhatsApp (abre em nova aba)";

/** Rótulo longo de cada link: o eyebrow da seção de destino, quando existe. */
function rotuloLongo(secao: string, rotulo: string): string {
  const alvo = conteudo.secoes.find((s) => s.id === secao);
  const eyebrow = alvo && "eyebrow" in alvo.dados ? alvo.dados.eyebrow : undefined;
  return eyebrow ?? rotulo;
}

function linhasDeAtendimento(): string[] {
  const { rodape, contato } = conteudo;
  if (rodape.atendimento?.length) return rodape.atendimento;
  const linhas: string[] = [];
  if (contato.atendimentoOnline) linhas.push("Atendimento online");
  if (contato.endereco)
    linhas.push(
      `${contato.endereco.logradouro}, ${contato.endereco.cidade}/${contato.endereco.uf}`,
    );
  return linhas;
}

/**
 * Rodapé claro de 4 colunas, linha legal e crédito. Monta também as peças
 * globais do modelo: o botão flutuante (que compacta aqui), o voltar ao topo
 * e os dois motores client (rolagem e reveals).
 */
export function Footer() {
  const { contato, escritorio, rodape } = conteudo;
  const flutuante = conteudo.chamadaFlutuante ?? {
    titulo: "Fale com o escritório",
    apoio: "WhatsApp",
  };
  const secoes = conteudo.navegacao.filter((item) => item.secao !== ID_HERO);
  const atendimento = linhasDeAtendimento();

  return (
    <>
      <footer id="rodape" aria-label="Rodapé" className="la-rodape">
        <div className="la-container">
          <div className="la-rodape__grid">
            <div>
              <p className="la-rodape__nome">{nomeMarca}</p>
              <p className="la-rodape__meta">{metaMarca}</p>
            </div>

            <div className="la-rodape__coluna">
              <h2>Contato</h2>
              <ul className="la-rodape__links">
                <li>
                  <a
                    href={linkWhatsApp("rodape")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="la-rodape__link"
                    aria-label={`WhatsApp ${contato.telefoneExibicao} (abre em nova aba)`}
                  >
                    WhatsApp {contato.telefoneExibicao}
                  </a>
                </li>
                {contato.email ? (
                  <li>
                    <a href={`mailto:${contato.email}`} className="la-rodape__link">
                      <EnderecoEmail email={contato.email} />
                    </a>
                  </li>
                ) : null}
                {INSTAGRAM_URL || contato.linkedinUrl ? (
                  <li className="la-rodape__redes">
                    {INSTAGRAM_URL ? (
                      <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="la-rodape__pilula"
                        aria-label={`Instagram do escritório, ${contato.instagramUsuario} (abre em nova aba)`}
                      >
                        <Instagram className="size-4" />
                        Instagram
                      </a>
                    ) : null}
                    {contato.linkedinUrl ? (
                      <a
                        href={contato.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="la-rodape__pilula"
                        aria-label="LinkedIn do escritório (abre em nova aba)"
                      >
                        <Linkedin className="size-4" />
                        LinkedIn
                      </a>
                    ) : null}
                  </li>
                ) : null}
              </ul>
            </div>

            {atendimento.length ? (
              <div className="la-rodape__coluna">
                <h2>Atendimento</h2>
                <ul>
                  {atendimento.map((linha) => (
                    <li key={linha}>{linha}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <nav aria-label="Seções" className="la-rodape__coluna la-rodape__secoes">
              <h2>Seções</h2>
              <ul className="la-rodape__links">
                {secoes.map((item) => (
                  <li key={item.secao}>
                    <a href={`#${item.secao}`} className="la-rodape__link">
                      {rotuloLongo(item.secao, item.rotulo)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="la-rodape__base">
            <div>
              <p className="la-legal">{rodape.avisoOab}</p>
              {rodape.privacidade ? <p className="la-legal">{rodape.privacidade}</p> : null}
            </div>
            <p className="la-legal la-rodape__credito">
              © {ANO} {escritorio.nome}
              {rodape.credito ? (
                <>
                  {" · "}
                  {rodape.credito.texto}{" "}
                  {rodape.credito.url ? (
                    <a href={rodape.credito.url} target="_blank" rel="noopener noreferrer">
                      {rodape.credito.nome}
                    </a>
                  ) : (
                    rodape.credito.nome
                  )}
                </>
              ) : null}
            </p>
          </div>
        </div>
      </footer>

      <a
        id="la-flutuante"
        href={linkWhatsApp("flutuante")}
        target="_blank"
        rel="noopener noreferrer"
        className="la-fab"
        data-escuro=""
        aria-label={ARIA_WHATS}
      >
        <span className="la-fab__texto" aria-hidden>
          <span className="la-fab__titulo">{flutuante.titulo}</span>
          <span className="la-fab__apoio">{flutuante.apoio}</span>
        </span>
        <span className="la-fab__icone" aria-hidden>
          <WhatsApp />
        </span>
      </a>
      <VoltarTopo />
      <MotorRolagem />
      <Revelador />
    </>
  );
}
