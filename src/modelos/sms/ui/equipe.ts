import { conteudo } from "@/conteudo/carregar";
import type { DadosDe, Imagem } from "@/conteudo/schema";

type Item = DadosDe<"credenciais">["itens"][number];

/** Item de credencial que é uma pessoa: traz OAB ou área de atuação, ou começa com Dr./Dra. */
export const ehPessoa = (item: Item) =>
  Boolean(item.oab || item.atuacao) || /^Dra?\.\s/.test(item.rotulo);

/** Foto de apoio enviada pelo cliente (as do acervo têm o alt "Imagem de acervo…"). */
const ehFotoReal = (foto: Imagem | undefined): foto is Imagem =>
  Boolean(foto && !foto.alt.startsWith("Imagem de acervo"));

/**
 * Equipe com retratos (o arranjo da origem: os sócios lado a lado no Sobre).
 * Vale quando as credenciais trazem duas pessoas ou mais e cada uma tem uma
 * foto real em imagens.apoio, na mesma ordem. Sem isso, o Sobre mostra o
 * retrato do advogado principal (ou o bloco escuro, sem foto do cliente) e
 * as pessoas ficam na lista das credenciais.
 */
export function equipeComRetratos(): { pessoas: Item[]; fotos: Imagem[] } | null {
  const credenciais = conteudo.secoes.find((s) => s.tipo === "credenciais");
  if (!credenciais) return null;
  const pessoas = credenciais.dados.itens.filter(ehPessoa).slice(0, 4);
  const fotos = conteudo.imagens.apoio.slice(0, pessoas.length);
  if (pessoas.length < 2 || fotos.length < pessoas.length || !fotos.every(ehFotoReal)) {
    return null;
  }
  return { pessoas, fotos };
}

/** Foto do ambiente (fundo desfocado das frentes e do contato): a primeira de apoio depois dos retratos da equipe. */
export function fotoDoAmbiente(): Imagem | undefined {
  return conteudo.imagens.apoio[equipeComRetratos()?.fotos.length ?? 0];
}
