import type { Secao } from "@/conteudo/schema";
import { Contato } from "./Contato";
import { Credenciais } from "./Credenciais";
import { Depoimentos } from "./Depoimentos";
import { Destaque } from "./Destaque";
import { Diferenciais } from "./Diferenciais";
import { Faq } from "./Faq";
import { Frentes } from "./Frentes";
import { Hero } from "./Hero";
import { Metodo } from "./Metodo";
import { Numeros } from "./Numeros";
import { ParaQuem } from "./ParaQuem";
import { Sobre } from "./Sobre";
import { Unidades } from "./Unidades";

/**
 * Um componente por `tipo` do schema. O switch é exaustivo: adicionar um tipo
 * no schema sem registrar aqui é erro de compilação, não página em branco.
 */
export function renderizarSecao(secao: Secao) {
  const { id } = secao;
  switch (secao.tipo) {
    case "hero":
      return <Hero key={id} id={id} dados={secao.dados} />;
    case "frentes":
      return <Frentes key={id} id={id} dados={secao.dados} />;
    case "numeros":
      return <Numeros key={id} id={id} dados={secao.dados} />;
    case "sobre":
      return <Sobre key={id} id={id} dados={secao.dados} />;
    case "credenciais":
      return <Credenciais key={id} id={id} dados={secao.dados} />;
    case "diferenciais":
      return <Diferenciais key={id} id={id} dados={secao.dados} />;
    case "paraQuem":
      return <ParaQuem key={id} id={id} dados={secao.dados} />;
    case "metodo":
      return <Metodo key={id} id={id} dados={secao.dados} />;
    case "depoimentos":
      return <Depoimentos key={id} id={id} dados={secao.dados} />;
    case "destaque":
      return <Destaque key={id} id={id} dados={secao.dados} />;
    case "faq":
      return <Faq key={id} id={id} dados={secao.dados} />;
    case "unidades":
      return <Unidades key={id} id={id} dados={secao.dados} />;
    case "contato":
      return <Contato key={id} id={id} dados={secao.dados} />;
    default: {
      const nunca: never = secao;
      return nunca;
    }
  }
}
