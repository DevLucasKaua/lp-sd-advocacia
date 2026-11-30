import { conteudo, INSTAGRAM_URL, linkWhatsApp } from "@/conteudo/carregar";
import type { Fato } from "@/conteudo/schema";

type Props = { fatos?: readonly Fato[]; className?: string };

/** Fileira de fatos curtos (rótulo técnico e valor), opcional em várias seções. */
export function Fatos({ fatos, className = "" }: Props) {
  if (!fatos?.length) return null;
  const { contato } = conteudo;
  const hrefDe = (f: Fato) =>
    f.link === "email" && contato.email
      ? `mailto:${contato.email}`
      : f.link === "instagram"
        ? INSTAGRAM_URL
        : f.link === "whatsapp"
          ? linkWhatsApp("contato")
          : undefined;
  return (
    <dl className={`grid gap-6 border-t border-line pt-6 sm:grid-cols-3 ${className}`}>
      {fatos.map((f) => {
        const href = hrefDe(f);
        return (
          <div key={f.valor} className="flex flex-col gap-2">
            {f.rotulo ? <dt className="mf-tecnico text-low">{f.rotulo}</dt> : null}
            <dd className="text-hi [overflow-wrap:anywhere]">
              {href ? (
                <a
                  href={href}
                  {...(f.link === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className="link-regua inline-flex min-h-11 items-center"
                >
                  {f.valor}
                </a>
              ) : (
                f.valor
              )}
              {f.legenda ? (
                <span className="mt-1 block text-[1.0625rem] text-mid">{f.legenda}</span>
              ) : null}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
