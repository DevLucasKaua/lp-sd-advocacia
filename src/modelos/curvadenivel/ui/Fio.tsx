import { gerarTraco } from "./relevo";

/**
 * Fio divisório em forma de curva de nível: quase reto, com a ondulação de
 * uma cota que atravessa terreno plano. Gerado no build por semente (o id
 * da seção), então cada divisória tem o seu desenho e não muda entre builds.
 */
export function Fio({ semente, className = "" }: { semente: string; className?: string }) {
  const d = gerarTraco(semente, [0, 10], [1000, 10], 7, 7);
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 1000 20"
      preserveAspectRatio="none"
      className={`block h-5 w-full text-line-2 ${className}`}
      fill="none"
      stroke="currentColor"
    >
      <path d={d} vectorEffect="non-scaling-stroke" strokeWidth="1" />
    </svg>
  );
}
