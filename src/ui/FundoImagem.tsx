import type { Imagem } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";

type FundoImagemProps = {
  imagem: Imagem;
  /** O hero é o LCP: carrega cedo e com prioridade. */
  prioritario?: boolean;
  /** Intensidade do véu por cima da foto, de 0 a 100. */
  veu?: number;
  /** "nenhum" entrega só a foto, para a seção montar o próprio véu por fora. */
  camada?: "duplo" | "suave" | "nenhum";
  posicao?: string;
  className?: string;
};

/**
 * Foto de fundo full-bleed. Server component de propósito: o LCP não pode
 * depender de hidratação.
 */
export function FundoImagem({
  imagem,
  prioritario = false,
  veu = 20,
  camada = "duplo",
  posicao = "object-center",
  className = "",
}: FundoImagemProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={srcDe(imagem)}
        srcSet={srcSetDe(imagem)}
        sizes="100vw"
        alt={imagem.alt}
        width={imagem.maior}
        height={imagem.altura}
        decoding="async"
        loading={prioritario ? "eager" : "lazy"}
        fetchPriority={prioritario ? "high" : "auto"}
        className={`h-full w-full object-cover ${posicao}`}
      />
      {camada !== "nenhum" ? (
        <>
          <div
            aria-hidden
            className={
              camada === "suave"
                ? "absolute inset-0 bg-linear-to-b from-canvas/70 via-canvas/15 to-canvas/75"
                : "absolute inset-0 bg-linear-to-b from-canvas/85 via-canvas/45 to-canvas/90"
            }
          />
          <div aria-hidden className="absolute inset-0 bg-canvas" style={{ opacity: veu / 100 }} />
        </>
      ) : null}
    </div>
  );
}
