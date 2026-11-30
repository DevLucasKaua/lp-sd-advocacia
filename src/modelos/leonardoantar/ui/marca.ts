import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { conteudo, OAB } from "@/conteudo/carregar";

/**
 * Escudo da marca para o lockup (header, menu): só o símbolo, sem o texto
 * do logo, que vira tipografia real. scripts/imagens.mjs copia
 * imagens-origem/marca-icone-clara.png quando existe; sem o arquivo, o
 * lockup fica só com o nome. Lido no build (server), nunca no navegador.
 */
const ICONE_CLARO = "/img/marca-icone-clara.png";

export type Icone = { src: string; largura: number; altura: number };

/** Largura e altura reais do PNG (cabeçalho IHDR), para o width/height do <img>. */
function icone(src: string): Icone | null {
  const caminho = join(process.cwd(), "public", src);
  if (!existsSync(caminho)) return null;
  const png = readFileSync(caminho);
  return { src, largura: png.readUInt32BE(16), altura: png.readUInt32BE(20) };
}

export const iconeClaro = icone(ICONE_CLARO);

/** "Advogado · OAB/SP 123.456" */
export const metaMarca = `${conteudo.escritorio.advogado.tratamento} · ${OAB}`;

export const nomeMarca = conteudo.escritorio.nomeCurto;
