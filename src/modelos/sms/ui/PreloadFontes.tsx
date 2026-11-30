import ReactDOM from "react-dom";

/* Os mesmos arquivos que o CSS do fontsource referencia: o bundler emite um
   só /_next/static/media/<nome>.<hash>.woff2 para cada um. */
const FONTES = [
  new URL(
    "../../../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2",
    import.meta.url,
  ),
  new URL(
    "../../../../node_modules/@fontsource-variable/roboto/files/roboto-latin-wght-normal.woff2",
    import.meta.url,
  ),
];

/** Serifa do título do hero e Roboto do corpo: a troca da reserva empurraria o texto. */
export function PreloadFontes() {
  for (const url of FONTES)
    ReactDOM.preload(url.href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return null;
}
