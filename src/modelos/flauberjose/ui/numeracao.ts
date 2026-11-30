import { conteudo } from "@/conteudo/carregar";
import type { TipoSecao } from "@/conteudo/schema";

/** Seções que ganham o numeral de assinatura; hero, sobre, destaque e contato ficam sem. */
const NUMERADAS = new Set<TipoSecao>([
  "frentes",
  "numeros",
  "credenciais",
  "diferenciais",
  "paraQuem",
  "metodo",
  "depoimentos",
  "faq",
  "unidades",
]);

/**
 * "01", "02"… na ordem em que as seções numeradas aparecem no conteudo.json.
 * Calculado do JSON, não do componente, para reordenar sem renumerar.
 */
export function numeroDaSecao(id: string): string {
  const posicao = conteudo.secoes
    .filter((s) => NUMERADAS.has(s.tipo))
    .findIndex((s) => s.id === id);
  return String(posicao + 1).padStart(2, "0");
}
