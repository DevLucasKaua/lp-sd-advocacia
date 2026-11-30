import type { ReactNode } from "react";
import { conteudo } from "@/conteudo/carregar";
import { Marca } from "@/ui/Marca";
import { Assinatura } from "./ui/Assinatura";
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
 * Sem logotipo enviado, a assinatura em texto das artes ocupa o lugar da
 * marca e o cabeçalho clareia ao rolar. Com logotipo, o cabeçalho fica no
 * grafite o tempo todo (o logo do cliente tem um tom só, e a troca de fundo
 * o apagaria num dos dois estados).
 */
export function Header({ nav, hrefWhatsApp, idHero }: Props) {
  const temLogo = Boolean(conteudo.imagens.logo);
  return (
    <>
      <PreloadFontes />
      <CabecalhoCliente
        nav={nav}
        hrefWhatsApp={hrefWhatsApp}
        idHero={idHero}
        sempreEscuro={temLogo}
        marca={temLogo ? <Marca sobreEscuro /> : <Assinatura />}
      />
    </>
  );
}
