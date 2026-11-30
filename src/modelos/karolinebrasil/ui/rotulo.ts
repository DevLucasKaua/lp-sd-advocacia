import { conteudo } from "@/conteudo/carregar";

/** A etiqueta da seção é o rótulo dela no menu; fora do menu, um nome genérico. */
export function rotuloDaSecao(id: string, padrao: string): string {
  return conteudo.navegacao.find((item) => item.secao === id)?.rotulo ?? padrao;
}
