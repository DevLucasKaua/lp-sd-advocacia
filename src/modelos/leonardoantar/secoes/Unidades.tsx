import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { atraso } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"unidades"> };

/**
 * Unidades: a referência não tem este slot. Versão mínima: lista com
 * hairlines, cada endereço com link para o mapa.
 */
export function Unidades({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="la-simples" data-la-secao="">
      <div className="la-container la-documentos">
        <div>
          <h2 id={`${id}-titulo`} className="la-h2" data-la-reveal="" style={atraso(0)}>
            {dados.titulo}
          </h2>
          {dados.apoio ? (
            <p className="la-head__intro" data-la-reveal="" style={atraso(1)}>
              {dados.apoio}
            </p>
          ) : null}
        </div>
        <ul className="la-lista">
          {dados.unidades.map((u, i) => (
            <li key={`${u.cidade}-${u.endereco}`} data-la-reveal="" style={atraso(i + 2)}>
              <span className="block text-hi">
                {u.cidade}/{u.uf}
              </span>
              <a
                href={urlMapa(u.consultaMapa)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline underline-offset-4"
                aria-label={`${u.endereco}, ver no mapa (abre em nova aba)`}
              >
                {u.endereco}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
