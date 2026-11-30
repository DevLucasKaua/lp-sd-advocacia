/**
 * Fontes auto-hospedadas (fontsource): os arquivos vêm do npm e entram no
 * build, sem baixar nada do Google na hora de compilar. Antes eram cinco
 * famílias por next/font/google e a busca falhava de forma intermitente no
 * Turbopack, local e na CI ("Module not found" na fonte).
 *
 * Cada CSS declara @font-face por subconjunto (unicode-range): o navegador só
 * baixa o arquivo latin da família que o tema usa. Os nomes das famílias
 * ficam nos temas (src/temas/*.css) via --font-display e --font-sans.
 */
import "@fontsource-variable/fraunces";
import "@fontsource-variable/inter";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/public-sans";
import "@fontsource/tenor-sans";
import "@fontsource-variable/petrona";
import "@fontsource-variable/petrona/wght-italic.css";
import "@fontsource-variable/manrope";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/dm-sans";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "@fontsource-variable/oswald";
import "@fontsource-variable/archivo";
import "@fontsource/prata";
import "@fontsource-variable/nunito-sans";
import "@fontsource-variable/montserrat";
import "@fontsource/yellowtail";
// modelo leonardoantar: display Light com itálico verdadeiro (no lugar da
// Creato Display da referência, que não está no fontsource), serifa de apoio
// e Poppins só nos rótulos verticais e no botão flutuante
import "@fontsource-variable/inter-tight/wght.css";
import "@fontsource-variable/inter-tight/wght-italic.css";
// eixo wght (58 KB) e não opsz (132 KB): a serifa de apoio aparece em
// 17 a 32px, onde o eixo óptico quase não muda o desenho
import "@fontsource-variable/newsreader/wght.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
// modelo sms: Roboto Light no corpo e nos rótulos (a serifa dos títulos é a
// Cormorant Garamond, que já está acima)
import "@fontsource-variable/roboto";
