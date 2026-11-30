import type { Imagem } from "@/conteudo/schema";

/**
 * Como o build é `output: "export"` com `images.unoptimized`, o srcset é
 * montado aqui a partir dos arquivos que scripts/imagens.mjs gera: a maior
 * largura mora no arquivo sem sufixo, as menores em `-<largura>.webp`.
 */
export function srcSetDe(imagem: Imagem): string {
  return imagem.larguras
    .map((largura) => {
      const arquivo =
        largura === imagem.maior ? `${imagem.base}.webp` : `${imagem.base}-${largura}.webp`;
      return `${arquivo} ${largura}w`;
    })
    .join(", ");
}

export function srcDe(imagem: Imagem): string {
  return `${imagem.base}.webp`;
}
