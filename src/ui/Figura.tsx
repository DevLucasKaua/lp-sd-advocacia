import type { Imagem } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";

type FiguraProps = {
  imagem: Imagem;
  sizes: string;
  className?: string;
  alt?: string;
};

/** Imagem de conteúdo com srcset e proporção travada por width e height. */
export function Figura({ imagem, sizes, className = "", alt }: FiguraProps) {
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
      loading="lazy"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
