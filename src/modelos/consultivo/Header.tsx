import type { ReactNode } from "react";
import { conteudo } from "@/conteudo/carregar";
import { Marca } from "@/ui/Marca";
import { Pilula } from "./ui/Pilula";
import { precarregarFontes } from "./ui/fontes";

type Props = {
  nav: readonly { rotulo: string; href: string }[];
  hrefWhatsApp: string;
  idHero: string;
  /** Ignorada: a pílula usa a logo do cliente ou o nome curto em tipografia própria. */
  marca: ReactNode;
};

/**
 * Server component fino: monta a marca no build e entrega à pílula (client),
 * que não importa o JSON.
 */
export function Header({ nav, hrefWhatsApp, idHero }: Props) {
  precarregarFontes();
  const { logo } = conteudo.imagens;
  const noturno = conteudo.tema.id === "noturno";
  const marca = logo ? (
    <Marca sobreEscuro={noturno} />
  ) : (
    <span className="cs-pilula__nome">{conteudo.escritorio.nomeCurto}</span>
  );
  return (
    <Pilula
      nav={nav}
      hrefWhatsApp={hrefWhatsApp}
      idHero={idHero}
      marca={marca}
      nomeCurto={conteudo.escritorio.nomeCurto}
    />
  );
}
