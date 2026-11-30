import { linkDoCta, linkWhatsApp } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "../ui/Botao";
import { Fatos } from "../ui/Fatos";
import { FormularioContato } from "../ui/FormularioContato";
import { atraso, ComEnfase } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"contato"> };

/**
 * Contato: cartão escuro com a intro (título, parágrafo e botão de
 * WhatsApp), os fatos de contato e o formulário que abre o WhatsApp. Sem
 * formulário no JSON, a coluna da direita some e a intro ocupa a largura.
 */
export function Contato({ id, dados }: Props) {
  const { formulario } = dados;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="la-contato"
      data-escuro=""
      data-la-secao=""
    >
      <div className="la-container la-contato__grid">
        <div className="la-contato__intro">
          {dados.eyebrow ? (
            <p className="la-eyebrow" data-la-reveal="" style={atraso(0)}>
              {dados.eyebrow}
            </p>
          ) : null}
          <h2
            id={`${id}-titulo`}
            className="la-h2 la-contato__titulo"
            data-la-reveal=""
            style={atraso(1)}
          >
            <ComEnfase texto={dados.titulo} enfase={dados.enfase} />
          </h2>
          <p data-la-reveal="" style={atraso(2)}>
            {dados.apoio}
          </p>
          <div data-la-reveal="" style={atraso(3)}>
            <Botao href={linkDoCta(dados.cta)} externo seta>
              {dados.cta.rotulo}
            </Botao>
          </div>
        </div>

        {formulario ? (
          <div className="la-contato__form" data-la-reveal="" style={atraso(4)}>
            <FormularioContato
              titulo={formulario.titulo}
              nota={formulario.nota}
              campos={{
                nome: formulario.nome,
                telefone: formulario.telefone,
                mensagem: formulario.mensagem,
              }}
              botao={formulario.botao}
              aviso={formulario.aviso}
              sucesso={formulario.sucesso}
              falha={formulario.falha}
              resumoErro={formulario.resumoErro}
              linkModelo={linkWhatsApp(formulario.origem)}
              linkReserva={linkDoCta(dados.cta)}
            />
          </div>
        ) : null}

        {dados.fatos?.length ? (
          <div className="la-contato__fatos" data-la-reveal="" style={atraso(5)}>
            <Fatos fatos={dados.fatos} variante="contato" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
