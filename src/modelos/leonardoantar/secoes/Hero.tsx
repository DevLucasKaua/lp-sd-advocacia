import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "../ui/Botao";
import { Foto } from "../ui/Foto";
import { atraso, ComEnfase, Eyebrow } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"hero"> };

/**
 * Hero escuro com o retrato integrado à direita (janela de 58% com máscara
 * e scrims) e, abaixo de 1024px, a foto no topo com o texto embaixo. Server
 * component: o retrato é o LCP. A entrada (M2h) é keyframe CSS que começa no
 * primeiro frame pintado (não espera a hidratação) e só existe sob html.js.
 */
export function Hero({ id, dados }: Props) {
  const linhas = [dados.tituloLinhaUm, dados.tituloLinhaDois, dados.tituloLinhaTres].filter(
    (l): l is string => Boolean(l),
  );
  let i = 0;
  const proximo = () => atraso(i++);
  // fotoInteira: a foto de paisagem (imagens.hero) cobre o hero todo, com a
  // pessoa de um lado e os véus do outro; sem ele, o retrato na janela de 58%
  const inteira = Boolean(dados.fotoInteira);
  const foto = inteira ? conteudo.imagens.hero : conteudo.imagens.retrato;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={inteira ? "la-hero la-hero--inteira" : "la-hero"}
      data-escuro=""
      data-la-hero=""
    >
      <div className="la-hero__foto">
        <Foto
          imagem={foto}
          sizes={inteira ? "100vw" : "(min-width: 1024px) 58vw, 100vw"}
          alt={inteira ? "" : undefined}
          prioritaria
        />
      </div>
      <div className="la-hero__scrim" aria-hidden />

      <div className="la-container">
        <div className="la-hero__copy">
          {dados.eyebrow ? (
            <Eyebrow traco montagem indice={i++}>
              {dados.eyebrow}
            </Eyebrow>
          ) : null}

          <h1
            id={`${id}-titulo`}
            className="la-hero__titulo"
            data-la-reveal="montagem"
            style={proximo()}
          >
            {linhas.map((linha) => (
              <span key={linha}>
                <ComEnfase texto={linha} enfase={dados.enfase} />
              </span>
            ))}
          </h1>

          <p className="la-hero__lead" data-la-reveal="montagem" style={proximo()}>
            {dados.subtitulo}
          </p>

          <div className="la-acoes" data-la-reveal="montagem" style={proximo()}>
            <Botao
              href={linkDoCta(dados.cta)}
              externo
              seta
              ariaLabel={`${dados.cta.rotulo} com o escritório (abre em nova aba)`}
            >
              {dados.cta.rotulo}
            </Botao>
            {dados.ctaSecundario ? (
              <Botao href={`#${dados.ctaSecundario.secao}`} variante="ghost">
                {dados.ctaSecundario.rotulo}
              </Botao>
            ) : null}
          </div>

          {dados.fatos?.length ? (
            <dl className="la-fatos la-fatos--hero" data-la-reveal="montagem" style={proximo()}>
              {dados.fatos.map((fato) => (
                <div key={fato.valor}>
                  {fato.rotulo ? <dt className="la-rotulo">{fato.rotulo}</dt> : null}
                  <dd>{fato.valor}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </section>
  );
}
