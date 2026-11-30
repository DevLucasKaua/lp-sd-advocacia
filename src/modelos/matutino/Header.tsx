import type { ReactNode } from "react";
import { conteudo } from "@/conteudo/carregar";
import { CabecalhoCliente } from "./ui/CabecalhoCliente";
import { PreloadFontes } from "./ui/PreloadFontes";

type ItemNav = { rotulo: string; href: string };

type Props = {
  nav: readonly ItemNav[];
  hrefWhatsApp: string;
  idHero: string;
  marca: ReactNode;
};

/**
 * No topo vai o monograma de listras do modelo com o nome curto composto em
 * Tenor Sans ao lado (e o resto do nome, como "Advocacia", embaixo em
 * caixa alta espaçada); o logotipo do cliente, se houver, fica no rodapé,
 * onde tem altura para ser lido (logo empilhado a 40 px vira um fio).
 */
export function Header({ nav, hrefWhatsApp, idHero }: Props) {
  const { nome, nomeCurto } = conteudo.escritorio;
  const complemento = nome.replace(nomeCurto, "").trim();
  return (
    <>
      <PreloadFontes />
      <CabecalhoCliente
        nav={nav}
        hrefWhatsApp={hrefWhatsApp}
        idHero={idHero}
        nome={nomeCurto}
        complemento={complemento}
      />
    </>
  );
}
