import { Escala } from "./Escala";

type Props = {
  /** linhas do endereço, de cima para baixo */
  endereco: readonly string[];
  hrefMapa: string;
};

/**
 * Planta de situação estilizada no lugar de um mapa: quadriculado de
 * levantamento, lotes em traço fino, o lote do escritório marcado com a
 * cor de apoio, a mira no centro, o norte e a escala. Desenho fixo e
 * decorativo (aria-hidden), sem chamar API de mapa; o endereço vem em
 * texto real ao lado e o link abre o mapa de verdade.
 */
export function Planta({ endereco, hrefMapa }: Props) {
  return (
    <figure className="flex flex-col">
      <div className="tr-prancha relative aspect-square w-full overflow-hidden border border-line">
        <svg
          viewBox="0 0 400 400"
          aria-hidden
          className="absolute inset-0 h-full w-full text-line-2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          {/* vias */}
          <path d="M0 132 C120 118 250 150 400 126" strokeWidth="14" className="text-panel" />
          <path d="M238 0 C226 140 262 260 246 400" strokeWidth="10" className="text-panel" />
          {/* lotes */}
          <path d="M20 20h90v92H20zM118 22h96v84h-96zM20 152h70v96H20zM96 152h120v62H96zM96 220h62v74H96zM164 220h52v74h-52zM20 256h70v66H20z" />
          <path d="M262 18h118v48H262zM262 72h56v44h-56zM324 72h56v44h-56zM270 148h110v72H270zM270 226h50v90h-50zM326 226h54v52h-54zM326 284h54v58h-54z" />
          <path d="M20 330h138v52H20zM164 304h52v78h-52zM262 324h54v58h-54z" />
          {/* lote marcado */}
          <path d="M96 152h120v62H96z" className="tr-lote" strokeWidth="1.5" />
          {/* mira */}
          <g className="text-hi" stroke="currentColor">
            <circle cx="156" cy="183" r="16" />
            <path d="M156 155v14M156 197v14M128 183h14M170 183h14" />
          </g>
          {/* norte */}
          <g className="text-hi" stroke="currentColor" transform="translate(356 336)">
            <circle r="18" />
            <path d="M0 -12 L6 8 L0 4 L-6 8 Z" fill="currentColor" />
          </g>
        </svg>
        <span aria-hidden className="tr-mono absolute top-0 left-0 bg-canvas px-3 py-2 text-low">
          Planta de situação
        </span>
        <span aria-hidden className="absolute bottom-4 left-4 text-hi">
          <Escala />
        </span>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <address className="tr-mono text-hi not-italic">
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
          className="-mt-3 inline-flex min-h-11 items-center gap-3 text-[1rem] font-medium text-hi underline decoration-line-2 underline-offset-[0.3em] transition-[text-decoration-color] duration-300 ease-dvsy hover:decoration-current"
        >
          Ver no mapa
          <span aria-hidden className="tr-seta">
            →
          </span>
        </a>
      </figcaption>
    </figure>
  );
}
