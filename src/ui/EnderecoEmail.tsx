import { Fragment } from "react";

/**
 * E-mail com pontos de quebra só onde faz sentido: depois do "@" e antes de
 * cada "." do domínio. Endereço longo no celular quebrava no meio da palavra
 * ("…advocaci / a.com.br") com break-all; com estes pontos, ele vira
 * "nome@" / "dominio" / ".com.br". O contêiner deve usar
 * overflow-wrap:anywhere (nunca break-all) como último recurso.
 *
 * Tudo sai dentro de um único <span>: vários nós soltos viravam itens
 * separados quando o link é flex com gap ("nome@  gmail  .com").
 */
export function EnderecoEmail({ email }: { email: string }) {
  const arroba = email.indexOf("@");
  if (arroba < 0) return <span>{email}</span>;
  const dominio = email.slice(arroba + 1).split(".");
  return (
    <span>
      {email.slice(0, arroba + 1)}
      <wbr />
      {dominio.map((parte, i) => (
        <Fragment key={`${i}-${parte}`}>
          {i > 0 ? (
            <>
              <wbr />.
            </>
          ) : null}
          {parte}
        </Fragment>
      ))}
    </span>
  );
}
