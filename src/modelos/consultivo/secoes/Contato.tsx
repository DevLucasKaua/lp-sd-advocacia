import { conteudo, INSTAGRAM_URL, linkDoCta, linkWhatsApp } from "@/conteudo/carregar";
import type { DadosDe, Fato } from "@/conteudo/schema";
import { EnderecoEmail } from "@/ui/EnderecoEmail";
import { Botao } from "../ui/Botao";
import { ComEnfase } from "../ui/Cabeca";
import { FormularioContato } from "../ui/FormularioContato";
import { atraso } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"contato"> };

/** Valor do fato como link, quando ele pede (e-mail, Instagram, WhatsApp). */
function ValorDoFato({ fato }: { fato: Fato }) {
  const { email } = conteudo.contato;
  if (fato.link === "email" && email)
    return (
      <a href={`mailto:${email}`}>
        <EnderecoEmail email={fato.valor} />
      </a>
    );
  if (fato.link === "instagram" && INSTAGRAM_URL)
    return (
      <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
        {fato.valor}
      </a>
    );
  if (fato.link === "whatsapp")
    return (
      <a
        href={linkWhatsApp("contato")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${fato.valor}, WhatsApp (abre em nova aba)`}
      >
        {fato.valor}
      </a>
    );
  return <>{fato.valor}</>;
}

/**
 * A chamada final: cartão escuro de raio grande (faixa escura da marca) com
 * um brilho do acento num canto. Sendo a última seção, ele avança sobre o
 * rodapé (que ganha o recuo em Footer.tsx) e assenta ao entrar na tela.
 */
export function Contato({ id, dados }: Props) {
  const ultima = conteudo.secoes.at(-1)?.id === id;
  const form = dados.formulario;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={`cs-final${ultima ? " cs-final--cobre" : ""}`}
    >
      <div className="cs-container">
        <div
          className={`cs-final__cartao${form ? " cs-final__cartao--form" : ""}`}
          data-escuro=""
          data-cs-cobre={ultima ? "" : undefined}
        >
          <div className="cs-final__texto">
            {dados.eyebrow ? (
              <p className="cs-sinal" data-cs-revela="">
                {dados.eyebrow}
              </p>
            ) : null}
            <h2
              id={`${id}-titulo`}
              className="cs-final__titulo"
              data-cs-revela=""
              style={atraso(1)}
            >
              <ComEnfase texto={dados.titulo} enfase={dados.enfase} />
            </h2>
            <p className="cs-lead" data-cs-revela="" style={atraso(2)}>
              {dados.apoio}
            </p>
            <div className="cs-acoes" data-cs-revela="" style={atraso(3)}>
              <Botao href={linkDoCta(dados.cta)} externo>
                {dados.cta.rotulo}
              </Botao>
            </div>
            {dados.fatos?.length ? (
              <dl className="cs-fatos" data-cs-revela="" style={atraso(4)}>
                {dados.fatos.map((f) => (
                  <div key={f.valor}>
                    <dt className="cs-rotulo">{f.rotulo ?? ""}</dt>
                    <dd>
                      <ValorDoFato fato={f} />
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>

          {form ? (
            <div data-cs-revela="" style={atraso(3)}>
              <FormularioContato
                titulo={form.titulo}
                nota={form.nota}
                campos={{ nome: form.nome, telefone: form.telefone, mensagem: form.mensagem }}
                botao={form.botao}
                aviso={form.aviso}
                sucesso={form.sucesso}
                falha={form.falha}
                resumoErro={form.resumoErro}
                linkModelo={linkWhatsApp(form.origem)}
                linkReserva={linkDoCta(dados.cta)}
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
