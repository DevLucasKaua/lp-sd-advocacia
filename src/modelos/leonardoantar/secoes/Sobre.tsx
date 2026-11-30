import { conteudo } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Fatos } from "../ui/Fatos";
import { Foto } from "../ui/Foto";
import { atraso, ComEnfase } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"sobre"> };

/** Atraso base da coluna de texto: a foto entra primeiro (M3). */
const BASE_TEXTO = 135;

/**
 * Quem sou: retrato em janela 4:3 que abre por máscara (M3) e coluna com
 * título, parágrafos e fatos. O CTA do JSON fica sem render (fiel à
 * referência: o botão flutuante e o cabeçalho cobrem a ação).
 */
export function Sobre({ id, dados }: Props) {
  let i = 0;
  const proximo = () => atraso(i++, BASE_TEXTO);

  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="la-quem" data-la-secao="">
      <div className="la-container la-quem__grid">
        <figure className="la-quem__figura" data-la-mascara="">
          <Foto imagem={conteudo.imagens.retrato} sizes="(min-width: 768px) 40vw, 100vw" />
        </figure>

        <div>
          {dados.eyebrow ? (
            <p className="la-eyebrow" data-la-reveal="" style={proximo()}>
              {dados.eyebrow}
            </p>
          ) : null}
          <h2
            id={`${id}-titulo`}
            className="la-h2 la-quem__titulo"
            data-la-reveal=""
            style={proximo()}
          >
            <ComEnfase texto={dados.titulo} enfase={dados.enfase} />
          </h2>
          {dados.paragrafos.map((p) => (
            <p key={p} data-la-reveal="" style={proximo()}>
              {p}
            </p>
          ))}
          {dados.fatos?.length ? (
            <Fatos fatos={dados.fatos} variante="claro" reveal style={proximo()} />
          ) : null}
        </div>
      </div>
    </section>
  );
}
