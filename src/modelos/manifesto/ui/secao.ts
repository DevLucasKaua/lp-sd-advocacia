import { conteudo, NAV } from "@/conteudo/carregar";

/**
 * Rótulo e número de uma seção para o cabeçalho dela: o rótulo é o do menu
 * (quando a seção está na navegação) e o número é a posição depois do hero.
 */
export function marcaDaSecao(id: string, reserva: string) {
  const indice = conteudo.secoes.findIndex((s) => s.id === id);
  const rotulo = NAV.find((item) => item.href === `#${id}`)?.rotulo ?? reserva;
  return { rotulo, numero: indice > 0 ? indice : undefined };
}
