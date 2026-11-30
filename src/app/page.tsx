import { conteudo } from "@/conteudo/carregar";
import { renderizarSecao } from "@/modelos/atual";

/** A página é a lista de seções do conteudo.json, na ordem em que estão lá. */
export default function Pagina() {
  return (
    <main id="conteudo" className="pb-20 sm:pb-0">
      {conteudo.secoes.map((secao) => renderizarSecao(secao))}
    </main>
  );
}
