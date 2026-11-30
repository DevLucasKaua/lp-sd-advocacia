import ReactDOM from "react-dom";

/* O mesmo arquivo que o @font-face do tokens.css referencia: o bundler emite
   um só /_next/static/media/<nome>.<hash>.woff2 para os dois. */
const FONTE = new URL(
  "../../../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2",
  import.meta.url,
);

/** Uma família para a página inteira: a troca da reserva empurraria o título do hero. */
export function PreloadFontes() {
  ReactDOM.preload(FONTE.href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return null;
}
