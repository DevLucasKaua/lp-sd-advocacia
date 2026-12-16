import type { ReactNode } from "react";
import { conteudo } from "@/conteudo/carregar";
import { Cabecalho } from "./ui/Cabecalho";
import { GoogleTagManager } from "./ui/GoogleTagManager";
import { PreloadFontes } from "./ui/PreloadFontes";

type ItemNav = { rotulo: string; href: string };

type Props = {
  nav: readonly ItemNav[];
  hrefWhatsApp: string;
  idHero: string;
  marca: ReactNode;
};

/**
 * Logo do cliente (ou o nome curto na display, quando não há logo) à
 * esquerda, menu na voz técnica expandida e o WhatsApp como bloco de acento.
 */
export function Header({ nav, hrefWhatsApp, idHero, marca }: Props) {
  return (
    <>
      <GoogleTagManager />
      <PreloadFontes />
      <Cabecalho
        nav={nav}
        hrefWhatsApp={hrefWhatsApp}
        idHero={idHero}
        marca={marca}
        nome={conteudo.escritorio.nomeCurto}
      />
    </>
  );
}
