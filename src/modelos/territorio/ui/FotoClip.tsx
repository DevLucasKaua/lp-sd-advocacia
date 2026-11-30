import type { ReactNode } from "react";
import type { Imagem } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";

type Props = {
  imagem: Imagem;
  /** atributo sizes do srcset */
  sizes: string;
  /** proporção fixa da moldura (classe aspect-*), dada pela posição na grade */
  proporcao: string;
  /** "sobe": a foto abre de baixo para cima; "lado": da esquerda para a direita */
  direcao?: "sobe" | "lado";
  posicao?: string;
  legenda?: ReactNode;
  className?: string;
  alt?: string;
};

/**
 * Foto que abre por clip-path ao entrar na tela (uma vez, 1,2 s, curva
 * pesada) e corre em parallax leve por dentro da moldura enquanto passa.
 *
 * Server component, sem framer-motion: a abertura é uma transição de CSS
 * disparada pelo atributo data-visto, que um único IntersectionObserver do
 * cabeçalho (ui/useAbertura) põe na <figure> (a figure não tem clip; uma
 * moldura 100% recortada nunca "intersecta"). O parallax é uma animação
 * ligada à rolagem por view-timeline (CSS puro, onde há suporte). Na
 * primeira versão, com motion.div + useScroll por foto, a hidratação custava
 * ~800 ms de script no Lighthouse móvel.
 *
 * Sem JavaScript, html:not(.js) abre a foto; com movimento reduzido ela
 * nasce aberta e parada (tokens.css).
 */
export function FotoClip({
  imagem,
  sizes,
  proporcao,
  direcao = "sobe",
  posicao = "object-center",
  legenda,
  className = "",
  alt,
}: Props) {
  return (
    <figure data-abre className={`tr-foto ${className}`}>
      <div
        data-clip={direcao}
        className={`tr-zoom relative overflow-hidden bg-carbon ${proporcao}`}
      >
        <div className="tr-parallax absolute inset-x-0 -top-[8%] -bottom-[8%]">
          <div className="tr-assenta h-full w-full">
            {/* prioridade baixa: as fotos das fichas ficam perto da dobra e o
                carregamento preguiçoso as buscava junto com o hero */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={srcDe(imagem)}
              srcSet={srcSetDe(imagem)}
              sizes={sizes}
              alt={alt ?? imagem.alt}
              width={imagem.maior}
              height={imagem.altura}
              decoding="async"
              loading="lazy"
              fetchPriority="low"
              className={`h-full w-full object-cover ${posicao}`}
            />
          </div>
        </div>
      </div>
      {legenda ? (
        <figcaption className="tr-mono mt-3 flex flex-wrap justify-between gap-x-4 gap-y-1 text-low">
          {legenda}
        </figcaption>
      ) : null}
    </figure>
  );
}
