import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "../ui/Botao";
import { Foto } from "../ui/Foto";
import { atraso, ComEnfase } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"destaque"> };

/**
 * Faixa de atendimento: cartão escuro com foto sob véu petróleo, a tese em
 * display, a caixa de vidro com o botão e três fatos. Sem chamada no JSON,
 * o botão fica sozinho sob o título; sem fatos, a fileira não aparece.
 */
export function Destaque({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="la-faixa" data-la-secao="">
      <div className="la-container">
        <div className="la-faixa__cartao" data-escuro="">
          <div className="la-faixa__foto">
            <Foto imagem={conteudo.imagens.hero} sizes="(min-width: 1280px) 1168px, 100vw" alt="" />
          </div>
          <div className="la-faixa__scrim" aria-hidden />

          <div className="la-faixa__conteudo">
            <h2
              id={`${id}-titulo`}
              className="la-faixa__titulo"
              data-la-reveal=""
              style={atraso(0)}
            >
              <ComEnfase texto={dados.frase} enfase={dados.enfase} />
            </h2>
            {dados.apoio && !dados.chamada ? (
              <p className="la-head__intro" data-la-reveal="" style={atraso(1)}>
                {dados.apoio}
              </p>
            ) : null}

            <div className="la-faixa__chamada" data-la-reveal="" style={atraso(1)}>
              {dados.chamada ? (
                <div>
                  <p className="la-faixa__kicker">{dados.chamada.kicker}</p>
                  <p className="la-faixa__valor">{dados.chamada.valor}</p>
                </div>
              ) : null}
              <Botao href={linkDoCta(dados.cta)} externo seta>
                {dados.cta.rotulo}
              </Botao>
            </div>

            {dados.fatos?.length ? (
              <ul className="la-faixa__fatos">
                {dados.fatos.map((fato, i) => (
                  <li key={fato.valor} data-la-reveal="" style={atraso(i + 2)}>
                    <p className="la-faixa__fato-valor">{fato.valor}</p>
                    {fato.legenda ? <p className="la-faixa__fato-legenda">{fato.legenda}</p> : null}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
