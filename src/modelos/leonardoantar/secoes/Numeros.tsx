import type { DadosDe } from "@/conteudo/schema";
import { atraso } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"numeros"> };

/**
 * Números: a referência não tem este slot. Versão mínima coerente com o
 * modelo: título e uma fileira de valores serifados sob hairline, estáticos
 * (a direção de motion não usa contadores).
 */
export function Numeros({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="la-simples" data-la-secao="">
      <div className="la-container">
        <div className="la-head">
          <h2 id={`${id}-titulo`} className="la-h2" data-la-reveal="" style={atraso(0)}>
            {dados.titulo}
          </h2>
        </div>
        <ul className="la-numeros">
          {dados.itens.map((item, i) => (
            <li key={item.rotulo} data-la-reveal="" style={atraso(i + 1)}>
              <p className="la-numeros__valor">
                {item.valor}
                {item.sufixo}
              </p>
              <p className="la-numeros__rotulo">{item.rotulo}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
