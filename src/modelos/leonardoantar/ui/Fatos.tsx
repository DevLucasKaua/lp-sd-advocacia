import type { CSSProperties, ReactNode } from "react";
import { conteudo, INSTAGRAM_URL, linkWhatsApp } from "@/conteudo/carregar";
import type { Fato } from "@/conteudo/schema";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

type Props = {
  fatos: readonly Fato[];
  variante: "claro" | "contato";
  reveal?: boolean;
  style?: CSSProperties;
};

/** O valor do fato vira link quando o JSON pede (e-mail, Instagram, WhatsApp). */
function valorDe(fato: Fato): ReactNode {
  const { contato } = conteudo;
  if (fato.link === "email" && contato.email)
    return (
      <a href={`mailto:${contato.email}`}>
        {fato.valor === contato.email ? <EnderecoEmail email={fato.valor} /> : fato.valor}
      </a>
    );
  if (fato.link === "instagram" && INSTAGRAM_URL)
    return (
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${fato.valor}, Instagram do escritório (abre em nova aba)`}
      >
        {fato.valor}
      </a>
    );
  if (fato.link === "whatsapp")
    return (
      <a href={linkWhatsApp("contato")} target="_blank" rel="noopener noreferrer">
        {fato.valor}
      </a>
    );
  return fato.valor;
}

/** Fileira de fatos (rótulo em caixa alta + valor + legenda) sob hairline. */
export function Fatos({ fatos, variante, reveal = false, style }: Props) {
  return (
    <dl
      className={`la-fatos la-fatos--${variante}`}
      data-la-reveal={reveal ? "" : undefined}
      style={style}
    >
      {fatos.map((fato) => (
        <div key={fato.valor}>
          <dt className="la-rotulo">{fato.rotulo ?? fato.valor}</dt>
          <dd>
            {fato.rotulo ? valorDe(fato) : null}
            {fato.legenda ? <span className="la-legal block">{fato.legenda}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}
