import ReactDOM from "react-dom";

/* O mesmo arquivo latin que o CSS do fontsource referencia: o bundler emite
   um só /_next/static/media/<nome>.<hash>.woff2 para os dois. */
const FONTES = [
  new URL(
    "../../../../node_modules/@fontsource/prata/files/prata-latin-400-normal.woff2",
    import.meta.url,
  ),
  new URL(
    "../../../../node_modules/@fontsource-variable/nunito-sans/files/nunito-sans-latin-wght-normal.woff2",
    import.meta.url,
  ),
];

/**
 * Pré-carrega as duas famílias do modelo. Sem isso o título do hero nasce na
 * fonte reserva e ganha uma linha quando a Prata chega, empurrando subtítulo,
 * botão e foto (CLS 0,19 em 375 px); nos outros modelos a foto é fundo e o
 * título não tem nada embaixo para empurrar.
 */
export function PreloadFontes() {
  for (const url of FONTES)
    ReactDOM.preload(url.href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return null;
}
