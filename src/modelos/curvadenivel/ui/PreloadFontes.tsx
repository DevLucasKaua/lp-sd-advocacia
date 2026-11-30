import ReactDOM from "react-dom";

/* Os mesmos arquivos que o @font-face do tokens.css referencia: o bundler
   emite um só /_next/static/media/<nome>.<hash>.woff2 para cada um. */
const TITULO = new URL("../fonte/instrument-sans-curva-500.woff2", import.meta.url).pathname;
const CORPO = new URL("../fonte/manrope-curva-400.woff2", import.meta.url).pathname;

/**
 * O LCP do modelo é texto (título e subtítulo do hero, sem foto atrás): as
 * duas fontes recortadas que pintam o hero vão cedo, junto com o CSS, em
 * vez de esperar o navegador descobri-las no @font-face. A Manrope 600 (só
 * botões e menu) fica de fora: chega a tempo sem disputar banda.
 */
export function PreloadFontes() {
  for (const href of [TITULO, CORPO])
    ReactDOM.preload(href, {
      as: "font",
      type: "font/woff2",
      crossOrigin: "anonymous",
      fetchPriority: "high",
    });
  return null;
}
