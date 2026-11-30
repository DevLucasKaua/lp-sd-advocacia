import { preload } from "react-dom";

/**
 * Arquivos latin das famílias que a primeira dobra usa. O `new URL(...,
 * import.meta.url)` faz o bundler emitir o mesmo arquivo (mesmo hash) que o
 * @font-face do fontsource referencia, então o preload e a fonte são um
 * download só.
 */
const FONTES = [
  new URL(
    "@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2",
    import.meta.url,
  ),
  new URL(
    "@fontsource-variable/inter-tight/files/inter-tight-latin-wght-italic.woff2",
    import.meta.url,
  ),
  new URL("@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2", import.meta.url),
  new URL(
    "@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2",
    import.meta.url,
  ),
  new URL("@fontsource/poppins/files/poppins-latin-500-normal.woff2", import.meta.url),
  new URL("@fontsource/poppins/files/poppins-latin-600-normal.woff2", import.meta.url),
].map((u) => u.pathname);

/**
 * Descobre as fontes já no <head>, em paralelo com o CSS, com prioridade
 * baixa: chegam antes do que se esperassem o layout (menos troca de fonte
 * visível), sem disputar banda com o retrato do hero, que é o LCP.
 */
export function precarregarFontes() {
  for (const href of FONTES)
    preload(href, {
      as: "font",
      type: "font/woff2",
      crossOrigin: "anonymous",
      fetchPriority: "low",
    });
}
