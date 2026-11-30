import { conteudo, retratoReal } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";

type Itens = DadosDe<"credenciais">["itens"];

/**
 * As credenciais são a equipe quando algum item traz OAB ou área de atuação
 * (cada item é uma pessoa, com o retrato em imagens.apoio na mesma ordem).
 * Sem isso são credenciais comuns (formação, comissões, títulos).
 */
export function ehEquipe(itens: Itens): boolean {
  return itens.some((item) => item.oab || item.atuacao);
}

/** Retratos de imagens.apoio que pertencem à equipe (um por pessoa, na ordem). */
export function retratosDaEquipe(): number {
  const credenciais = conteudo.secoes.find((s) => s.tipo === "credenciais");
  return credenciais && ehEquipe(credenciais.dados.itens) ? credenciais.dados.itens.length : 0;
}

/** Foto de fundo do destaque: a primeira de apoio depois dos retratos da equipe, ou o retrato. */
export function fotoDoDestaque() {
  return conteudo.imagens.apoio[retratosDaEquipe()] ?? conteudo.imagens.retrato;
}

/**
 * A foto do destaque é do cliente (retrato real ou foto de apoio que não é de
 * acervo)? Foto real nunca vai para o cinza (regra F08); o preto e branco da
 * origem fica só para o acervo.
 */
export function destaqueEhFotoReal(): boolean {
  const foto = fotoDoDestaque();
  if (foto === conteudo.imagens.retrato) return retratoReal;
  return !foto.alt.startsWith("Imagem de acervo");
}
