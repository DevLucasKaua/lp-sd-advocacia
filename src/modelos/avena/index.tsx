/**
 * Modelo "avena" (Selo de cera): papel claro alternado com musgo, veludo
 * quase preto e névoa, todos no matiz da marca (ui/paleta); Instrument Serif
 * condensada nos títulos, Poppins no corpo e um manuscrito nos acentos; selo
 * de cera com a inicial do escritório e fios finos que correm até ele.
 * Nasceu da LP da Avena Precatórios e serve a qualquer área.
 * Cada modelo exporta o mesmo trio; o layout só conhece `@/modelos/atual`.
 */
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/sacramento/latin-400.css";
import "./tokens.css";

export { Header } from "./Header";
export { Footer } from "./Footer";
export { renderizarSecao } from "./secoes/registro";
