import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "../ui/Botao";
import { Cabeca } from "../ui/Cabeca";
import { Foto } from "../ui/Foto";
import { atraso } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"sobre"> };

/** Retrato (preso à esquerda no desktop) com o nome e a OAB numa legenda de vidro; texto, fatos e ação à direita. */
export function Sobre({ id, dados }: Props) {
  const { advogado } = conteudo.escritorio;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="cs-secao">
      <div className="cs-container cs-sobre__grade">
        <figure className="cs-retrato" data-cs-revela="">
          <Foto imagem={conteudo.imagens.retrato} sizes="(min-width: 1024px) 40vw, 100vw" />
          <figcaption className="cs-retrato__legenda">
            <span>{advogado.nome}</span>
            <span className="cs-rotulo">{OAB}</span>
          </figcaption>
        </figure>
        <div className="cs-sobre__texto">
          <Cabeca id={id} titulo={dados.titulo} eyebrow={dados.eyebrow} enfase={dados.enfase} />
          {dados.paragrafos.map((p, i) => (
            <p key={p.slice(0, 32)} data-cs-revela="" style={atraso(i + 1)}>
              {p}
            </p>
          ))}
          {dados.fatos?.length ? (
            <dl className="cs-fatos" data-cs-revela="" style={atraso(4)}>
              {dados.fatos.map((f) => (
                <div key={f.valor}>
                  <dt className="cs-rotulo">{f.rotulo ?? ""}</dt>
                  <dd>{f.valor}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <div className="cs-acoes" data-cs-revela="" style={atraso(5)}>
            <Botao href={linkDoCta(dados.cta)} externo>
              {dados.cta.rotulo}
            </Botao>
          </div>
        </div>
      </div>
    </section>
  );
}
