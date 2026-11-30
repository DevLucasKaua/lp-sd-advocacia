import { conteudo } from "@/conteudo/carregar";
import type { Imagem } from "@/conteudo/schema";

/**
 * Distribuição das fotos pelas seções, sempre na mesma ordem para o build ser
 * determinístico: retrato, apoios e a cena do hero formam uma fila sem
 * repetição; o hero usa o recorte (ou o primeiro da fila), o sobre leva os
 * dois seguintes, o contato o próximo, e o método gira pelo resto. Com poucas
 * fotos a fila recomeça, e aí sim alguma se repete.
 */
const { imagens } = conteudo;
const fila: Imagem[] = [];
for (const img of [imagens.retrato, ...imagens.apoio, imagens.hero])
  if (!fila.some((f) => f.base === img.base)) fila.push(img);

let cursor = 0;
const proxima = () => fila[cursor++ % fila.length];

export const FOTO_HERO = imagens.recorte ? null : proxima();
export const FOTOS_SOBRE = [proxima(), proxima()] as const;
export const FOTO_CONTATO = proxima();
const inicioMetodo = cursor;
export const fotoDoMetodo = (i: number) => fila[(inicioMetodo + i) % fila.length];
/** O cartão de imagem das áreas usa a cena do hero, que é paisagem. */
export const FOTO_AREAS = imagens.hero;
