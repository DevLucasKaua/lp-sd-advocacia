import type { ElementType, ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  como?: ElementType;
};

/**
 * Bloco observado: o vigia único do cabeçalho (ui/useVigia) põe
 * `data-visto` quando ele entra na tela, uma vez. A animação mora no CSS do
 * modelo (máscara de título, fio até o selo); sem JavaScript a classe `js`
 * não existe no <html> e nada nasce escondido. Server component: nenhuma
 * ilha de React por título.
 */
export function Observador({ children, className, como: Como = "div" }: Props) {
  return (
    <Como data-observar="" className={className}>
      {children}
    </Como>
  );
}
