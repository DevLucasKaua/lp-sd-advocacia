import { preload } from "react-dom";

/**
 * A Archivo recortada do modelo (fonte/), o único arquivo de fonte que a
 * página usa (título, corpo e números). O `new URL(..., import.meta.url)` faz
 * o bundler emitir o mesmo arquivo que o @font-face do tokens.css
 * referencia: o preload e a fonte são um download só. Vai cedo porque a
 * troca de fonte no h1 seria deslocamento visível.
 */
const FONTE = new URL("../fonte/archivo-consultivo.woff2", import.meta.url).pathname;

export function precarregarFontes() {
  preload(FONTE, {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
    fetchPriority: "high",
  });
}
