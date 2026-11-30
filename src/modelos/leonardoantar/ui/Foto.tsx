import type { CSSProperties } from "react";
import type { Imagem } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";

type Props = {
  imagem: Imagem;
  sizes: string;
  /** "" para foto decorativa; sem valor, usa o alt do conteudo.json. */
  alt?: string;
  prioritaria?: boolean;
  style?: CSSProperties;
};

/** Foto do cliente com srcset; o enquadramento vem do CSS do slot. */
export function Foto({ imagem, sizes, alt, prioritaria = false, style }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={srcDe(imagem)}
      srcSet={srcSetDe(imagem)}
      sizes={sizes}
      alt={alt ?? imagem.alt}
      width={imagem.maior}
      height={imagem.altura}
      decoding="async"
      loading={prioritaria ? "eager" : "lazy"}
      fetchPriority={prioritaria ? "high" : "auto"}
      style={style}
    />
  );
}
