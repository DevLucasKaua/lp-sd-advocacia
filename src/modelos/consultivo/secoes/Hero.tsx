import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "../ui/Botao";
import { ComEnfase } from "../ui/Cabeca";
import { Foto } from "../ui/Foto";
import { Rotativo } from "../ui/Rotativo";
import { atraso } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"hero"> };

/** As frentes do rótulo rotativo: os itens da seção de frentes ou, sem ela, as áreas. */
function frentes(): string[] {
  const secao = conteudo.secoes.find((s) => s.tipo === "frentes");
  const itens = secao?.tipo === "frentes" ? secao.dados.itens.map((i) => i.rotulo) : [];
  return itens.length ? itens : conteudo.escritorio.areas;
}

/**
 * Hero tipográfico: rótulo rotativo com as frentes, título grande em sans
 * com tracking fechado, subtítulo e ações embaixo, fatos à direita e a foto
 * (imagens.hero) logo abaixo da dobra, que se abre pelas laterais ao rolar.
 * Server component; o título sai sem animação (é o LCP de texto).
 */
export function Hero({ id, dados }: Props) {
  const linhas = [dados.tituloLinhaUm, dados.tituloLinhaDois, dados.tituloLinhaTres].filter(
    (l): l is string => Boolean(l),
  );
  // a ênfase pode atravessar linhas: aplicada linha a linha, quando cabe na linha
  const enfaseNaLinha = (linha: string) =>
    dados.enfase && linha.includes(dados.enfase) ? dados.enfase : undefined;

  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="cs-hero" data-cs-hero="">
      <div className="cs-container cs-hero__topo">
        <div className="cs-hero__linha" data-cs-entra="" style={atraso(0)}>
          {dados.eyebrow ? <p className="cs-rotulo">{dados.eyebrow}</p> : null}
          <Rotativo itens={frentes()} />
        </div>

        <h1 id={`${id}-titulo`} className="cs-hero__titulo">
          {linhas.map((linha) => (
            <span key={linha}>
              <ComEnfase texto={linha} enfase={enfaseNaLinha(linha)} />
            </span>
          ))}
        </h1>

        <div className="cs-hero__base">
          <div className="cs-hero__chamada" data-cs-entra="" style={atraso(2)}>
            <p className="cs-lead">{dados.subtitulo}</p>
            <div className="cs-acoes">
              <Botao href={linkDoCta(dados.cta)} externo>
                {dados.cta.rotulo}
              </Botao>
              {dados.ctaSecundario ? (
                <Botao href={`#${dados.ctaSecundario.secao}`} variante="secundario">
                  {dados.ctaSecundario.rotulo}
                </Botao>
              ) : null}
            </div>
          </div>

          <dl className="cs-hero__fatos" data-cs-entra="" style={atraso(4)}>
            {(dados.fatos?.length
              ? dados.fatos
              : [{ rotulo: conteudo.escritorio.advogado.tratamento, valor: OAB }]
            ).map((fato) => (
              <div key={fato.valor}>
                <dt className="cs-rotulo">{fato.rotulo ?? ""}</dt>
                <dd>{fato.valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="cs-container cs-hero__midia" data-cs-entra="" style={atraso(5)}>
        <div className="cs-hero__janela" data-cs-abre="">
          <Foto imagem={conteudo.imagens.hero} sizes="100vw" prioritaria />
        </div>
      </div>
    </section>
  );
}
