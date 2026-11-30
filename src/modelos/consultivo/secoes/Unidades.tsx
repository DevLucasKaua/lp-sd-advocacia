import { urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Cabeca } from "../ui/Cabeca";
import { atraso } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"unidades"> };

/** Unidades em cartões brancos; o endereço é o link para o mapa. */
export function Unidades({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="cs-secao">
      <div className="cs-container">
        <Cabeca id={id} titulo={dados.titulo} introducao={dados.apoio} lado />
        <ul className="cs-unidades">
          {dados.unidades.map((u, i) => (
            <li
              key={`${u.cidade}-${u.endereco}`}
              className="cs-unidade"
              data-cs-revela=""
              style={atraso(i)}
            >
              <h3 className="cs-h3">
                {u.cidade}/{u.uf}
              </h3>
              <a
                href={urlMapa(u.consultaMapa)}
                target="_blank"
                rel="noopener noreferrer"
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
