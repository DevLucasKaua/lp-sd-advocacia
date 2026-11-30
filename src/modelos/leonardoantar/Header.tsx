import type { ReactNode } from "react";
import { conteudo, INSTAGRAM_URL, OAB } from "@/conteudo/carregar";
import { Cabecalho } from "./ui/Cabecalho";
import { precarregarFontes } from "./ui/fontesCriticas";
import { iconeClaro, metaMarca, nomeMarca } from "./ui/marca";

type Props = {
  nav: readonly { rotulo: string; href: string }[];
  hrefWhatsApp: string;
  idHero: string;
  /** Ignorada: o lockup deste modelo é o escudo + o nome em tipografia real. */
  marca: ReactNode;
};

/**
 * Server component fino: lê o que o cabeçalho precisa do conteúdo no build
 * e entrega ao componente client, que não importa o JSON.
 */
export function Header({ nav, hrefWhatsApp, idHero }: Props) {
  precarregarFontes();
  return (
    <Cabecalho
      nav={nav}
      hrefWhatsApp={hrefWhatsApp}
      idHero={idHero}
      nome={nomeMarca}
      meta={metaMarca}
      oab={OAB}
      icone={iconeClaro}
      instagram={INSTAGRAM_URL}
      instagramUsuario={conteudo.contato.instagramUsuario}
      linkedin={conteudo.contato.linkedinUrl}
      notaMenu={conteudo.rodape.atendimento?.[0] ?? "Atendimento online"}
    />
  );
}
