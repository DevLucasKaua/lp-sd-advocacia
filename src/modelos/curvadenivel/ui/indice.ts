import { conteudo } from "@/conteudo/carregar";

/** Dois dígitos: 1 vira "01". */
export const doisDigitos = (n: number) => String(n).padStart(2, "0");

/**
 * Rótulo curto da seção: o eyebrow do conteúdo, senão o item de navegação
 * que aponta para ela, senão o rótulo neutro do tipo.
 */
export function rotuloDaSecao(id: string, eyebrow: string | undefined, reserva: string): string {
  if (eyebrow) return eyebrow;
  return conteudo.navegacao.find((n) => n.secao === id)?.rotulo ?? reserva;
}

/** Semente estável do relevo: o nome do escritório mais o uso. */
export const sementeDe = (uso: string) => `${conteudo.escritorio.nome}:${uso}`;
