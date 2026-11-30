import { conteudo } from "@/conteudo/carregar";

/**
 * A letra do selo e do rodapé: a primeira letra do nome curto do escritório,
 * pulando tratamento ("Dr.", "Dra.") e artigos soltos. Sai em caixa alta.
 */
export function inicialDoEscritorio(nome: string = conteudo.escritorio.nomeCurto): string {
  const palavras = nome
    .split(/\s+/)
    .filter(
      (p) => p && !/^(dr|dra|drs|dras)\.?$/i.test(p) && !/^(a|o|as|os|de|da|do|e|&)$/i.test(p),
    );
  const letra = (palavras[0] ?? nome).match(/\p{L}|\p{N}/u)?.[0] ?? "A";
  return letra.toLocaleUpperCase("pt-BR");
}
