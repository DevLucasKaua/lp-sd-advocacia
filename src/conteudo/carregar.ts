/**
 * Único ponto de leitura do conteúdo. O import é estático de propósito: sob
 * `output: "export"` o JSON é resolvido no build, e se não passar no schema o
 * build falha, que é o mesmo efeito do CI.
 */
import bruto from "../../conteudo.json";
import { Conteudo, type Cta, type Secao } from "./schema";

export const conteudo: Conteudo = Conteudo.parse(bruto);

export const SITE_URL = conteudo.site.url;

/** "OAB/SP 123.456", com espaço inquebrável entre a sigla e o número; sem UF
    (exceção autorizada pelo admin), "OAB nº 123456". */
const { oab } = conteudo.escritorio.advogado;
export const OAB = oab.uf ? `OAB/${oab.uf} ${oab.numero}` : `OAB nº ${oab.numero}`;

const BASE_WA = `https://wa.me/${conteudo.contato.whatsappE164.replace("+", "")}`;

/** Fonte única dos links de WhatsApp. Nenhum componente monta wa.me fora daqui. */
export function linkWhatsApp(origem?: string): string {
  const mensagem = (origem && conteudo.whatsapp.porOrigem[origem]) || conteudo.whatsapp.padrao;
  return `${BASE_WA}?text=${encodeURIComponent(mensagem)}`;
}

export function linkDoCta(cta: Cta): string {
  return linkWhatsApp(cta.origem);
}

export const NAV = conteudo.navegacao.map((item) => ({
  rotulo: item.rotulo,
  href: `#${item.secao}`,
}));

export const PERGUNTAS =
  (conteudo.secoes.find((s) => s.tipo === "faq") as Extract<Secao, { tipo: "faq" }> | undefined)
    ?.dados.perguntas ?? [];

export const UNIDADES =
  (
    conteudo.secoes.find((s) => s.tipo === "unidades") as
      Extract<Secao, { tipo: "unidades" }> | undefined
  )?.dados.unidades ?? [];

export function urlMapa(consulta: string): string {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(consulta);
}

export const INSTAGRAM_URL = conteudo.contato.instagramUsuario
  ? `https://www.instagram.com/${conteudo.contato.instagramUsuario.slice(1)}/`
  : undefined;

/** O id do hero é o alvo da marca no cabeçalho e do observador do botão flutuante. */
export const ID_HERO = conteudo.secoes[0].id;

/** O retrato é foto do cliente? Foto real sempre em cor: nada de duotone nem
    cinza (7 LPs tiveram o duotone tirado à mão; Fabiana Prates, MS Advocacia). */
export const retratoReal =
  conteudo.imagens.retratoReal ?? !conteudo.imagens.retrato.alt.startsWith("Imagem de acervo");
