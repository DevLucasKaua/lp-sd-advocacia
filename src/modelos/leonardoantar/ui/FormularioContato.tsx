"use client";

import { useRef, useState, type FormEvent } from "react";

type Campo = { rotulo: string; placeholder?: string; erro: string };
type Nome = "nome" | "telefone" | "mensagem";

type Props = {
  titulo: string;
  nota?: string;
  campos: Record<Nome, Campo>;
  botao: string;
  aviso: string;
  sucesso: string;
  falha: string;
  resumoErro: string;
  /** Link wa.me da origem do formulário (linkWhatsApp), cujo texto traz {nome}, {telefone} e {mensagem}. */
  linkModelo: string;
  /** Link da origem de contato, usado quando o navegador bloqueia a nova aba. */
  linkReserva: string;
};

const ORDEM: Nome[] = ["nome", "telefone", "mensagem"];

/** Aceita só dígitos (no máximo 11: DDD + número) e formata como (31) 90000-0000. */
function mascararTelefone(valor: string): string {
  const d = valor.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  const ddd = `(${d.slice(0, 2)}) `;
  const resto = d.slice(2);
  const corte = d.length === 11 ? 5 : 4;
  return resto.length > corte
    ? `${ddd}${resto.slice(0, corte)}-${resto.slice(corte)}`
    : ddd + resto;
}

function validar(nome: Nome, valor: string): boolean {
  const v = valor.trim();
  if (nome === "nome") return v.length >= 2;
  if (nome === "telefone") {
    const digitos = v.replace(/\D/g, "");
    return digitos.length >= 10 && digitos.length <= 11;
  }
  return v.length >= 10;
}

/**
 * Formulário que monta a mensagem e abre o WhatsApp numa nova aba; nada vai
 * a servidor e nada é armazenado. Valida no blur e no envio; no envio
 * inválido, o foco vai ao primeiro campo com erro e um resumo é anunciado.
 */
export function FormularioContato(props: Props) {
  const { campos } = props;
  const [valores, setValores] = useState<Record<Nome, string>>({
    nome: "",
    telefone: "",
    mensagem: "",
  });
  const [erros, setErros] = useState<Partial<Record<Nome, boolean>>>({});
  const [status, setStatus] = useState<"" | "erro" | "sucesso" | "falha">("");
  const refs = useRef<Partial<Record<Nome, HTMLInputElement | HTMLTextAreaElement | null>>>({});

  const aoSair = (nome: Nome) =>
    setErros((atual) => ({ ...atual, [nome]: !validar(nome, valores[nome]) }));

  const aoEnviar = (e: FormEvent) => {
    e.preventDefault();
    const novos = Object.fromEntries(ORDEM.map((n) => [n, !validar(n, valores[n])])) as Record<
      Nome,
      boolean
    >;
    setErros(novos);
    const primeiro = ORDEM.find((n) => novos[n]);
    if (primeiro) {
      setStatus("erro");
      refs.current[primeiro]?.focus();
      return;
    }
    const [base, consulta = ""] = props.linkModelo.split("?text=");
    const texto = decodeURIComponent(consulta)
      .replace("{nome}", valores.nome.trim())
      .replace("{telefone}", valores.telefone.trim())
      .replace("{mensagem}", valores.mensagem.trim());
    // sem "noopener" nas features: com ele o retorno é sempre null e não daria
    // para saber se o bloqueador de pop-up agiu; o opener é cortado à mão
    const janela = window.open(`${base}?text=${encodeURIComponent(texto)}`, "_blank");
    if (janela) janela.opener = null;
    setStatus(janela === null ? "falha" : "sucesso");
  };

  const campo = (nome: Nome) => {
    const c = campos[nome];
    const id = `contato-${nome}`;
    const idErro = `${id}-erro`;
    const comErro = Boolean(erros[nome]);
    const comum = {
      id,
      name: nome,
      required: true,
      placeholder: c.placeholder,
      value: valores[nome],
      className: "la-form__campo",
      "aria-invalid": comErro || undefined,
      "aria-describedby": comErro ? idErro : undefined,
      onBlur: () => aoSair(nome),
    };
    return (
      <div key={nome}>
        <label htmlFor={id} className="la-rotulo la-form__rotulo">
          {c.rotulo}
        </label>
        {nome === "mensagem" ? (
          <textarea
            {...comum}
            ref={(el) => {
              refs.current[nome] = el;
            }}
            rows={4}
            onChange={(e) => setValores((v) => ({ ...v, [nome]: e.target.value }))}
          />
        ) : (
          <input
            {...comum}
            ref={(el) => {
              refs.current[nome] = el;
            }}
            type={nome === "telefone" ? "tel" : "text"}
            inputMode={nome === "telefone" ? "numeric" : undefined}
            autoComplete={nome === "telefone" ? "tel-national" : "name"}
            maxLength={nome === "telefone" ? 15 : 80}
            onChange={(e) => {
              const valor = nome === "telefone" ? mascararTelefone(e.target.value) : e.target.value;
              setValores((v) => ({ ...v, [nome]: valor }));
            }}
          />
        )}
        {comErro ? (
          <p id={idErro} className="la-form__erro la-legal">
            {c.erro}
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <form className="la-form" noValidate onSubmit={aoEnviar} aria-labelledby="contato-form-titulo">
      <h3 id="contato-form-titulo" className="la-form__titulo">
        {props.titulo}
      </h3>
      {props.nota ? <p className="la-form__nota la-legal">{props.nota}</p> : null}
      <div className="la-form__campos">{ORDEM.map(campo)}</div>
      <button type="submit" className="la-botao la-botao--primario la-botao--largo">
        <span>{props.botao}</span>
        <span aria-hidden className="la-botao__seta">
          →
        </span>
      </button>
      <p className="la-form__status la-legal" role="status" aria-live="polite">
        {status === "erro" ? props.resumoErro : null}
        {status === "sucesso" ? props.sucesso : null}
        {status === "falha" ? (
          <a href={props.linkReserva} target="_blank" rel="noopener noreferrer">
            {props.falha}
          </a>
        ) : null}
      </p>
      <p className="la-form__aviso la-legal">{props.aviso}</p>
    </form>
  );
}
