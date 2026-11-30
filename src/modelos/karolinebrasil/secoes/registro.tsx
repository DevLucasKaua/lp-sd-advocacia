import { Fragment } from "react";
import { conteudo } from "@/conteudo/carregar";
import type { Secao, TipoSecao } from "@/conteudo/schema";
import { TransicaoFitas } from "../ui/TransicaoFitas";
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

/** Seções que moram na faixa escura; o resto é creme. */
const ESCURAS = new Set<TipoSecao>(["metodo", "credenciais", "depoimentos"]);

/** Uma seção escura logo depois de uma clara abre com as fitas cruzadas. */
function abreComFitas(secao: Secao): boolean {
  if (!ESCURAS.has(secao.tipo)) return false;
  const i = conteudo.secoes.findIndex((s) => s.id === secao.id);
  return i > 0 && !ESCURAS.has(conteudo.secoes[i - 1].tipo);
}

function componente(secao: Secao) {
  const { id } = secao;
  switch (secao.tipo) {
    case "hero":
      return <Hero id={id} dados={secao.dados} />;
    case "frentes":
      return <Frentes id={id} dados={secao.dados} />;
    case "numeros":
      return <Numeros id={id} dados={secao.dados} />;
    case "sobre":
      return <Sobre id={id} dados={secao.dados} />;
    case "credenciais":
      return <Credenciais id={id} dados={secao.dados} />;
    case "diferenciais":
      return <Diferenciais id={id} dados={secao.dados} />;
    case "paraQuem":
      return <ParaQuem id={id} dados={secao.dados} />;
    case "metodo":
      return <Metodo id={id} dados={secao.dados} />;
    case "depoimentos":
      return <Depoimentos id={id} dados={secao.dados} />;
    case "destaque":
      return <Destaque id={id} dados={secao.dados} />;
    case "faq":
      return <Faq id={id} dados={secao.dados} />;
    case "unidades":
      return <Unidades id={id} dados={secao.dados} />;
    case "contato":
      return <Contato id={id} dados={secao.dados} />;
    default: {
      const nunca: never = secao;
      return nunca;
    }
  }
}

/**
 * Um componente por `tipo` do schema. O switch é exaustivo: adicionar um tipo
 * no schema sem registrar aqui é erro de compilação, não página em branco.
 */
export function renderizarSecao(secao: Secao) {
  return (
    <Fragment key={secao.id}>
      {abreComFitas(secao) ? <TransicaoFitas /> : null}
      {componente(secao)}
    </Fragment>
  );
}
