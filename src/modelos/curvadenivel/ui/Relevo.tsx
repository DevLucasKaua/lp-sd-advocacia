import type { ReactNode } from "react";
import { gerarRelevo, type OpcoesRelevo } from "./relevo";

type Props = OpcoesRelevo & {
  className?: string;
  /** as curvas "respiram" (1 a 2 px em 12 s, só transform) */
  respira?: boolean;
  /** a linha de destaque se desenha uma vez na chegada (hero) */
  desenha?: boolean;
  /** espessura do traço em px de tela */
  traco?: number;
  /** cota de destaque a 60%: quando corre atrás de texto */
  suave?: boolean;
  /** sem cota de destaque (o hero desenha a sua só na faixa do título) */
  semDestaque?: boolean;
};

/**
 * Curvas de nível do escritório, em SVG gerado no build (server component):
 * a mesma semente desenha o mesmo relevo em todo build. O traço não escala
 * com o desenho (vector-effect), então a linha fica fina em qualquer
 * largura. Decorativo: fora da árvore de acessibilidade.
 */
export function Relevo({
  className = "",
  respira = false,
  desenha = false,
  traco = 1,
  suave = false,
  semDestaque = false,
  ...opcoes
}: Props) {
  const r = gerarRelevo(opcoes);
  const fora = semDestaque ? -1 : r.destaque;
  const pares = r.cotas.filter((_, i) => i !== fora && i % 2 === 0).join("");
  const impares = r.cotas.filter((_, i) => i !== fora && i % 2 === 1).join("");
  // cada trecho da linha de destaque é um path, para desenhar todos juntos
  const destaque = r.cotas[r.destaque].split("M").filter(Boolean);
  const caixa = `0 0 ${r.largura} ${r.altura}`;
  // Cada camada é um <svg> próprio: a respiração anima o elemento inteiro
  // (transform composto na GPU). Animar o transform de um <path> dentro do
  // SVG repintava o relevo a cada quadro, sem fim, e pesava na thread
  // principal do Lighthouse móvel.
  const camada = (filhos: ReactNode, classe = "") => (
    <svg
      aria-hidden
      focusable="false"
      viewBox={caixa}
      preserveAspectRatio="xMidYMid slice"
      className={`absolute inset-0 h-full w-full ${classe}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {filhos}
    </svg>
  );
  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      {camada(
        <path
          d={pares}
          className="cn-curvas"
          strokeWidth={traco}
          vectorEffect="non-scaling-stroke"
        />,
        respira ? "cn-respira" : "",
      )}
      {camada(
        <path
          d={impares}
          className="cn-curvas"
          strokeWidth={traco}
          vectorEffect="non-scaling-stroke"
        />,
        respira ? "cn-respira-2" : "",
      )}
      {semDestaque
        ? null
        : camada(
            <g
              className={`cn-curva-destaque ${suave ? "cn-destaque-suave" : ""}`}
              strokeWidth={traco * 1.6}
            >
              {destaque.map((d) => (
                <path
                  key={d.slice(0, 24)}
                  d={`M${d}`}
                  vectorEffect="non-scaling-stroke"
                  pathLength={desenha ? 1 : undefined}
                  className={desenha ? "cn-desenha-entrada" : ""}
                />
              ))}
            </g>,
          )}
    </div>
  );
}
