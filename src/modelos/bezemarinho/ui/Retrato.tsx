import type { Imagem } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";

type RetratoProps = {
  imagem: Imagem;
  sizes: string;
  /** No hero o retrato é parte do LCP: carrega cedo e com prioridade. */
  prioritario?: boolean;
};

/** Foto 4:5 preenchendo o cartão, ancorada no topo (rosto acima da placa). */
export function Retrato({ imagem, sizes, prioritario = false }: RetratoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={srcDe(imagem)}
      srcSet={srcSetDe(imagem)}
      sizes={sizes}
      alt={imagem.alt}
      width={imagem.maior}
      height={imagem.altura}
      decoding="async"
      loading={prioritario ? "eager" : "lazy"}
      fetchPriority={prioritario ? "high" : "auto"}
      className="absolute inset-0 h-full w-full object-cover object-top"
    />
  );
}
