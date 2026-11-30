import { Analytics } from "@vercel/analytics/react";
import type { Metadata, Viewport } from "next";
import ReactDOM from "react-dom";
import { JsonLd } from "@/components/JsonLd";
import { SkipLink } from "@/components/SkipLink";
import { WhatsAppFlutuante } from "@/components/WhatsAppFlutuante";
import { conteudo, ID_HERO, linkWhatsApp, NAV, SITE_URL } from "@/conteudo/carregar";
import { contraste } from "@/lib/contraste";
import { srcSetDe } from "@/lib/imagens";
import { Footer, Header, MODELO_ATUAL } from "@/modelos/atual";
import "@/temas/fontes";
import { Marca } from "@/ui/Marca";
import "./globals.css";

const { escritorio, seo, tema } = conteudo;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: seo.titulo, template: `%s | ${escritorio.nomeCurto}` },
  description: seo.descricao,
  applicationName: escritorio.nomeCurto,
  authors: [{ name: escritorio.advogado.nome, url: SITE_URL }],
  creator: escritorio.nomeCurto,
  publisher: escritorio.nome,
  keywords: [...seo.palavrasChave],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: escritorio.nome,
    title: seo.titulo,
    description: seo.descricao,
    images: [
      { url: "/og.jpg", width: 1200, height: 630, alt: `${escritorio.nome}, ${seo.titulo}` },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.titulo,
    description: seo.descricao,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
};

const COR_TEMA: Record<typeof tema.id, string> = {
  editorial: "#f4f0e8",
  noturno: "#070707",
  marfim: "#f7f5f0",
};

export const viewport: Viewport = {
  themeColor: tema.paleta?.canvas ?? COR_TEMA[tema.id],
  colorScheme: tema.id === "noturno" ? "dark" : "light",
};

/** A paleta do cliente vira variáveis inline no <html>, vencendo o tema. */
function estiloDaPaleta(): React.CSSProperties | undefined {
  const p = tema.paleta;
  if (!p) return undefined;
  const vars: Record<string, string> = {};
  if (p.accent) {
    vars["--color-accent"] = p.accent;
    // o texto sobre o acento do cliente é branco ou quase-preto, o que tiver
    // mais contraste; o hover escurece o próprio acento
    vars["--color-on-accent"] =
      contraste(p.accent, "#ffffff") >= contraste(p.accent, "#141414") ? "#ffffff" : "#141414";
    vars["--color-accent-hover"] = `color-mix(in oklab, ${p.accent} 82%, black)`;
  }
  if (p.canvas) vars["--color-canvas"] = p.canvas;
  if (p.hi) vars["--color-hi"] = p.hi;
  // sem cor secundária, a do cliente é o próprio acento (e não a do modelo)
  if (p.apoio ?? p.accent) vars["--color-apoio"] = (p.apoio ?? p.accent)!;
  // faixa escura da marca e as variações que os modelos usam no lugar da
  // tinta própria (bordô, ameixa, marinho); só valem com html[data-marca]
  if (p.escura) {
    vars["--color-marca-escura"] = p.escura;
    vars["--color-marca-escura-funda"] = `color-mix(in oklab, ${p.escura} 72%, black)`;
    vars["--color-marca-escura-clara"] = `color-mix(in oklab, ${p.escura} 86%, white)`;
    vars["--color-marca-escura-linha"] = `color-mix(in oklab, ${p.escura} 74%, white)`;
    vars["--color-marca-escura-suave"] = `color-mix(in oklab, ${p.escura} 30%, white)`;
  }
  return vars as React.CSSProperties;
}

/**
 * O `sizes` da foto do hero em cada modelo que não a mostra na largura toda.
 * Tem de ser igual ao da tag img: o React junta os dois preloads só quando
 * srcset e sizes batem. Diferentes, saem dois preloads, o navegador baixa a
 * foto grande pelo do layout, a img usa essa do cache e o preload da menor
 * fica sem uso: "hero-800.webp was preloaded using link preload but not used
 * within a few seconds" no console e build.console-limpo reprovado (job 876
 * da fábrica, modelo manifesto em 1440 px), além do download dobrado.
 */
const SIZES_DO_HERO: Record<string, string> = {
  lorenasantos: "(min-width: 1024px) 50vw, 100vw",
  manifesto: "(min-width: 1024px) 48vw, 100vw",
  matutino: "(min-width: 1024px) 34vw, 100vw",
  pbv: "(min-width: 1024px) 470px, 90vw",
  sms: "(min-width: 1024px) 48vw, 100vw",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // O fundo do hero é o LCP: o preload com imageSrcSet faz o download começar
  // antes de o parser chegar na tag img. No modelo leonardoantar o hero é o
  // retrato (janela de 58% no desktop, largura toda abaixo de 1024px), a não
  // ser que o hero peça a foto inteira (hero.fotoInteira, aí é imagens.hero).
  const dadosHero = conteudo.secoes.find((s) => s.tipo === "hero")?.dados as
    { fotoInteira?: boolean } | undefined;
  const retratoNoHero = (MODELO_ATUAL as string) === "leonardoantar" && !dadosHero?.fotoInteira;
  const recorteNoHero = (MODELO_ATUAL as string) === "karolinebrasil" && conteudo.imagens.recorte;
  const lcp = retratoNoHero
    ? conteudo.imagens.retrato
    : recorteNoHero
      ? recorteNoHero
      : conteudo.imagens.hero;
  ReactDOM.preload(`${lcp.base}.webp`, {
    as: "image",
    type: "image/webp",
    imageSrcSet: srcSetDe(lcp),
    imageSizes: retratoNoHero
      ? "(min-width: 1024px) 58vw, 100vw"
      : recorteNoHero
        ? "(min-width: 768px) 50vw, 100vw"
        : (SIZES_DO_HERO[MODELO_ATUAL as string] ?? "100vw"),
    fetchPriority: "high",
  });

  return (
    <html
      lang="pt-BR"
      data-tema={tema.id}
      data-modelo={MODELO_ATUAL}
      data-marca={tema.paleta?.escura ? "" : undefined}
      data-whatsapp={tema.whatsappVerde ? "verde" : undefined}
      style={estiloDaPaleta()}
    >
      <body className="min-h-screen bg-canvas font-sans text-mid antialiased">
        {/* Marca que o JavaScript está de pé, antes da primeira pintura. O
            fallback de globals.css usa isso para não deixar a página invisível
            se a hidratação não acontecer. */}
        <script
          dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }}
        />
        <JsonLd />
        <SkipLink />
        <Header
          nav={NAV}
          hrefWhatsApp={linkWhatsApp("header")}
          idHero={ID_HERO}
          marca={
            <Marca
              // o cabeçalho do avena é sempre veludo (escuro), em qualquer tema
              sobreEscuro={tema.id === "noturno" || (MODELO_ATUAL as string) === "avena"}
            />
          }
        />
        {children}
        <Footer />
        <WhatsAppFlutuante href={linkWhatsApp("flutuante")} idHero={ID_HERO} />
        {/* Web Analytics da Vercel só no build da Vercel (`vercel build` define
            VERCEL=1): no build local do checklist e no da Hostinger (FTP) o
            script /_vercel/insights não existe e viraria 404 no console. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
