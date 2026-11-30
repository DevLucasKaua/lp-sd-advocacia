import type { Metadata } from "next";
import { conteudo, linkDoCta, linkWhatsApp } from "@/conteudo/carregar";
import { Botao } from "@/ui/Botao";
import { WhatsApp } from "@/ui/Icones";

export const metadata: Metadata = {
  title: "Página não encontrada",
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

type Copy = {
  eyebrow?: string;
  titulo: string;
  enfase?: string;
  texto: string;
  botaoInicio: string;
  ctaRotulo: string;
  href: string;
};

/**
 * Copy da 404: `conteudo.pagina404` quando existe; senão, o texto padrão do
 * template (o mesmo de antes, para os repos que não têm o campo).
 */
function copy(): Copy {
  const p = conteudo.pagina404;
  if (!p)
    return {
      titulo: "Página não encontrada",
      texto:
        "O endereço que você abriu não existe ou foi movido. Volte ao início ou fale com o escritório pelo WhatsApp.",
      botaoInicio: "Voltar ao início",
      ctaRotulo: "Falar no WhatsApp",
      href: linkWhatsApp("header"),
    };
  return {
    eyebrow: p.eyebrow,
    titulo: p.titulo,
    enfase: p.enfase,
    texto: p.texto,
    botaoInicio: p.botaoInicio,
    ctaRotulo: p.cta.rotulo,
    href: linkDoCta(p.cta),
  };
}

/** Trecho em ênfase em itálico, na cor de ênfase do modelo (ou no acento). */
function Titulo({ titulo, enfase }: { titulo: string; enfase?: string }) {
  const i = enfase ? titulo.indexOf(enfase) : -1;
  if (!enfase || i < 0) return <>{titulo}</>;
  return (
    <>
      {titulo.slice(0, i)}
      <em className="italic" style={{ color: "var(--la-em, var(--color-accent))" }}>
        {enfase}
      </em>
      {titulo.slice(i + enfase.length)}
    </>
  );
}

export default function NaoEncontrada() {
  const c = copy();
  // com a copy nova, a ação principal é voltar ao início; sem ela, fica como era
  const inicioPrimario = Boolean(conteudo.pagina404);
  return (
    <main id="conteudo" className="pagina-404 gutter grid min-h-[70vh] place-items-center py-32">
      <div className="pagina-404__caixa max-w-[52ch] text-center">
        {c.eyebrow ? (
          <p className="pagina-404__eyebrow micro mb-4 text-accent">{c.eyebrow}</p>
        ) : null}
        <h1 className="pagina-404__titulo text-h2 uppercase tracking-[0.06em] text-hi">
          <Titulo titulo={c.titulo} enfase={c.enfase} />
        </h1>
        <p className="pagina-404__texto mt-5 text-mid">{c.texto}</p>
        <div className="pagina-404__acoes mt-9 flex flex-wrap items-center justify-center gap-3">
          <Botao href="/" variante={inicioPrimario ? "primario" : "secundario"}>
            {c.botaoInicio}
          </Botao>
          <Botao
            href={c.href}
            externo
            variante={inicioPrimario ? "secundario" : "primario"}
            icone={<WhatsApp className="size-4" />}
          >
            {c.ctaRotulo}
          </Botao>
        </div>
      </div>
    </main>
  );
}
