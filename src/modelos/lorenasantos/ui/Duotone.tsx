import type { Imagem } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";

type Veu = "gradiente" | "taupe" | "fundo";

type DuotoneProps = {
  imagem: Imagem;
  sizes: string;
  className?: string;
  /** Tratamento por cima da foto dessaturada: gradiente taupe→tinta em
   *  mix-blend color (padrão), taupe chapado, ou a cor de fundo da faixa
   *  chapada (para a foto sumir atrás de um texto). */
  veu?: Veu;
  opacidade?: number;
  posicao?: string;
  /** O hero é o LCP: carrega cedo e com prioridade. */
  prioritario?: boolean;
  classeImagem?: string;
};

const FUNDO: Record<Veu, string> = {
  gradiente: "linear-gradient(160deg, var(--ls-taupe) 0%, var(--ls-tinta) 100%)",
  taupe: "var(--ls-taupe)",
  fundo: "var(--color-canvas)",
};

/**
 * Toda foto do modelo passa por aqui: dessaturada, com um leve ganho de
 * contraste e um véu de cor por cima. É o que faz fotos de origens
 * diferentes lerem como uma só família. Server component: nada depende
 * de hidratação.
 */
export function Duotone({
  imagem,
  sizes,
  className = "",
  veu = "gradiente",
  opacidade = 0.55,
  posicao = "object-center",
  prioritario = false,
  classeImagem = "",
}: DuotoneProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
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
        className={`h-full w-full object-cover grayscale contrast-[1.08] brightness-[0.97] ${posicao} ${classeImagem}`}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: FUNDO[veu],
          mixBlendMode: veu === "fundo" ? "normal" : "color",
          opacity: opacidade,
        }}
      />
    </div>
  );
}
