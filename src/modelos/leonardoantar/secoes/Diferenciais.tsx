import type { DadosDe } from "@/conteudo/schema";
import { Cabeca } from "../ui/Cabeca";
import { atraso, ComEnfase } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"diferenciais"> };

/**
 * Como trabalho: cabeçalho de seção e grade de 4 células separadas por
 * hairline, cada uma com número serifado e o rótulo do item como h3. A
 * descrição e o CTA dos itens ficam no JSON sem render (fiel à referência).
 */
export function Diferenciais({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="la-trabalho" data-la-secao="">
      <div className="la-container">
        <Cabeca
          eyebrow={dados.eyebrow}
          idTitulo={`${id}-titulo`}
          classeTitulo="la-h2 la-trabalho__titulo"
          titulo={<ComEnfase texto={dados.titulo} enfase={dados.enfase} />}
          introducao={dados.introducao}
        />
        <ul className="la-trabalho__grade">
          {dados.itens.map((item, i) => (
            <li key={item.rotulo}>
              <div data-la-reveal="" style={atraso(i)}>
                <span className="la-numero" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{item.rotulo}</h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
