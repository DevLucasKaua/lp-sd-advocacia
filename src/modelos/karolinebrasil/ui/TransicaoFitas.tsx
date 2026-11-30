import { conteudo } from "@/conteudo/carregar";
import { Fita } from "./Fita";

/** Nome e apoio das fitas: o nome curto e as duas primeiras áreas do escritório. */
export function textoDasFitas() {
  const { escritorio } = conteudo;
  return { nome: escritorio.nomeCurto, apoio: escritorio.areas.slice(0, 2).join(" · ") };
}

/**
 * Passagem da área clara para a faixa escura: uma cunha escura sobe em
 * diagonal e duas fitas se cruzam por cima. Entra antes de toda seção escura
 * que vem depois de uma clara (secoes/registro.tsx decide).
 */
export function TransicaoFitas() {
  const texto = textoDasFitas();
  return (
    <div aria-hidden className="relative h-[240px] overflow-hidden bg-canvas md:h-[340px]">
      <div className="kb-cunha absolute inset-x-0 bottom-0 h-[62%] bg-(--kb-banda)" />
      <div className="absolute top-[38%] left-1/2 w-[130vw] -translate-x-1/2 -rotate-[5deg]">
        <Fita variante="clara" reversa {...texto} className="shadow-lg" />
      </div>
      <div className="absolute top-[34%] left-1/2 w-[130vw] -translate-x-1/2 rotate-[2.5deg]">
        <Fita variante="escura" {...texto} className="shadow-xl" />
      </div>
    </div>
  );
}
