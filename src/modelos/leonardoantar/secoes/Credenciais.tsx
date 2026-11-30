import type { DadosDe } from "@/conteudo/schema";
import { atraso } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"credenciais"> };

/**
 * Credenciais: a referência não tem este slot. Versão mínima no padrão da
 * lista de documentos: título à esquerda, itens com hairline à direita.
 */
export function Credenciais({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="la-simples" data-la-secao="">
      <div className="la-container la-documentos">
        <h2 id={`${id}-titulo`} className="la-h2" data-la-reveal="" style={atraso(0)}>
          {dados.titulo}
        </h2>
        <ul className="la-lista">
          {dados.itens.map((item, i) => (
            <li key={item.rotulo} data-la-reveal="" style={atraso(i + 1)}>
              <span className="block text-hi">{item.rotulo}</span>
              {item.detalhe ? <span className="la-legal block">{item.detalhe}</span> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
