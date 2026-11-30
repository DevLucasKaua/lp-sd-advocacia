import { gerarTraco } from "./relevo";

/**
 * A cota de destaque do hero: uma curva de nível em sépia que corre só na
 * faixa do título (o elemento pai é o bloco do h1) e se esvai nas pontas.
 * Antes ela era uma cota do relevo inteiro e, conforme a largura, cruzava o
 * subtítulo; presa à faixa do título, nunca passa pelo texto de leitura.
 * Começa um pouco antes do texto e se esvai pouco depois do fim da coluna. Gerada no build pela semente do escritório.
 */
export function CotaTitulo({ semente }: { semente: string }) {
  const d = gerarTraco(semente, [0, 70], [1000, 30], 40, 8);
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-[8%] -left-[clamp(1.125rem,0.5rem+2.6vw,3.5rem)] -right-[12%] [mask-image:linear-gradient(to_right,transparent,black_8%,black_78%,transparent)]"
    >
      <svg
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
        focusable="false"
        className="block h-full w-full overflow-visible"
        fill="none"
      >
        <path
          d={d}
          className="cn-curva-destaque cn-destaque-suave cn-desenha-entrada"
          strokeWidth="1.6"
          strokeLinecap="round"
          pathLength={1}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}
