import { Escala } from "./Escala";
import { Marco } from "./Marco";
import { gerarRelevo, gerarTraco } from "./relevo";
import { Seta } from "./Seta";

type Props = {
  semente: string;
  /** linhas do endereço, de cima para baixo */
  endereco: readonly string[];
  hrefMapa: string;
  /** nome curto que rotula o marco da sede */
  rotulo: string;
};

/**
 * Mapa estilizado da sede, no lugar de um mapa de verdade: relevo do
 * escritório em curvas, um rio em azul de hidrografia, a sede como marco
 * geodésico no centro, rosa dos ventos e escala gráfica. Desenho gerado no
 * build e decorativo (aria-hidden); o endereço vem em texto real ao lado e
 * "Ver no mapa" abre o Google Maps (link, sem API).
 */
export function Mapa({ semente, endereco, hrefMapa, rotulo }: Props) {
  const relevo = gerarRelevo({
    semente: `${semente}:mapa`,
    proporcao: 1,
    linhas: 8,
    elevacoes: 4,
    malha: 40,
    faixaDestaque: { x0: 0.25, x1: 0.75, y0: 0.25, y1: 0.75 },
  });
  const rio = gerarTraco(`${semente}:rio`, [-20, 180], [1020, 860], 150, 5);
  const afluente = gerarTraco(`${semente}:afluente`, [640, 1020], [560, 560], 60, 3);
  return (
    <figure className="flex flex-col">
      <div className="relative aspect-square w-full overflow-hidden border border-line bg-panel">
        <svg
          viewBox="0 0 1000 1000"
          aria-hidden
          focusable="false"
          className="absolute inset-0 h-full w-full"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d={relevo.cotas.filter((_, i) => i !== relevo.destaque).join("")}
            className="cn-curvas"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={relevo.cotas[relevo.destaque]}
            className="cn-curva-destaque"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path d={rio} className="cn-agua" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          <path
            d={afluente}
            className="cn-agua"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          {/* rosa dos ventos */}
          <g transform="translate(872 128)" className="text-hi" stroke="currentColor">
            <circle r="46" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.5" />
            <path d="M0-62 9-9 0 0-9-9Z" fill="currentColor" vectorEffect="non-scaling-stroke" />
            <path d="M0 62 9 9 0 0-9 9Z" vectorEffect="non-scaling-stroke" />
            <path d="M-62 0-9-9 0 0-9 9ZM62 0 9-9 0 0 9 9Z" vectorEffect="non-scaling-stroke" />
          </g>
          {/* mira da sede */}
          <g className="text-hi" stroke="currentColor" strokeWidth="1">
            <circle cx="500" cy="500" r="64" vectorEffect="non-scaling-stroke" opacity="0.55" />
            <path
              d="M500 410v40M500 550v40M410 500h40M550 500h40"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        </svg>
        <span
          aria-hidden
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] text-hi"
        >
          <Marco cheio className="size-6" />
        </span>
        <span
          aria-hidden
          className="cn-mono absolute top-[calc(50%+2.6rem)] left-1/2 -translate-x-1/2 bg-panel px-2 py-0.5 whitespace-nowrap text-hi"
        >
          {rotulo}
        </span>
        <span aria-hidden className="absolute bottom-4 left-4 w-28 text-hi">
          <Escala trechos={4} />
        </span>
      </div>
      <figcaption className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <address className="text-[1.0625rem] leading-relaxed text-hi not-italic">
          {endereco.map((linha) => (
            <span key={linha} className="block">
              {linha}
            </span>
          ))}
        </address>
        <a
          href={hrefMapa}
          target="_blank"
          rel="noopener noreferrer"
          className="-mt-2 inline-flex min-h-11 items-center gap-3 text-[1rem] font-semibold text-hi underline decoration-line-2 underline-offset-[0.3em] transition-[text-decoration-color] duration-300 ease-dvsy hover:decoration-current"
        >
          Ver no mapa
          <Seta className="cn-seta size-4 shrink-0" />
        </a>
      </figcaption>
    </figure>
  );
}
