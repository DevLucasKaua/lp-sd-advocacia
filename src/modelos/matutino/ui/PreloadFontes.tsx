import ReactDOM from "react-dom";

/* O mesmo arquivo latin que o CSS do fontsource referencia: o bundler emite
   um só /_next/static/media/<nome>.<hash>.woff2 para os dois. */
const FONTES = [
  new URL(
    "../../../../node_modules/@fontsource/tenor-sans/files/tenor-sans-latin-400-normal.woff2",
    import.meta.url,
  ),
  new URL(
    "../../../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
    import.meta.url,
  ),
];

/** Título do hero em Tenor Sans, corpo em Manrope: a troca da reserva empurraria o texto. */
export function PreloadFontes() {
  for (const url of FONTES)
    ReactDOM.preload(url.href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return null;
}
