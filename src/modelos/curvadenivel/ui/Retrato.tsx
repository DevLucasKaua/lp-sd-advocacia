import { conteudo, OAB, retratoReal } from "@/conteudo/carregar";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { gerarAneis } from "./relevo";

/**
 * Retrato redondo no topo de um morro: anéis de curva de nível gerados por
 * semente em volta, um deles na sépia. Sem foto do cliente (F22/F24), a
 * imagem é o bloco liso da faixa escura e o círculo vira um disco escuro
 * com os mesmos anéis: o desenho não depende de rosto. Foto real sempre em
 * cor, sem filtro.
 */
export function Retrato({ semente, className = "" }: { semente: string; className?: string }) {
  const { imagens, escritorio } = conteudo;
  const aneis = gerarAneis(semente, 5, 0.355, 0.47);
  return (
    <figure className={className}>
      <div className="relative aspect-square w-full">
        <svg
          aria-hidden
          focusable="false"
          viewBox="0 0 1000 1000"
          className="absolute inset-0 h-full w-full"
          fill="none"
        >
          {aneis.cotas.map((d, i) => (
            <path
              key={d.slice(0, 24)}
              d={d}
              vectorEffect="non-scaling-stroke"
              strokeWidth={i === aneis.destaque ? 1.6 : 1}
              className={i === aneis.destaque ? "cn-curva-destaque" : "cn-curvas"}
            />
          ))}
        </svg>
        <div
          className={`absolute inset-[19%] overflow-hidden rounded-full bg-carbon ${
            retratoReal ? "" : "ring-2 ring-line-2"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={srcDe(imagens.retrato)}
            srcSet={srcSetDe(imagens.retrato)}
            sizes="(min-width: 768px) 26vw, 64vw"
            alt={imagens.retrato.alt}
            width={imagens.retrato.maior}
            height={imagens.retrato.altura}
            decoding="async"
            loading="lazy"
            className="h-full w-full scale-[1.04] object-cover object-[center_22%]"
          />
        </div>
      </div>
      <figcaption className="cn-mono mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-center text-low">
        <span className="text-hi">{escritorio.advogado.nome}</span>
        <span>{OAB}</span>
      </figcaption>
    </figure>
  );
}
