import { NAV } from "@/conteudo/carregar";
import { Sobretitulo } from "./Sobretitulo";

type TituloProps = {
  /** O id da seção: o h2 recebe `${id}-titulo` e o sobretítulo vem do rótulo de navegação. */
  id: string;
  children: string;
  apoio?: string;
  centrado?: boolean;
  className?: string;
};

/** Divide o título para pôr as últimas palavras em prata, como a origem faz com o fecho da frase. */
export function comPrata(titulo: string) {
  const palavras = titulo.trim().split(/\s+/);
  if (palavras.length < 3) return { inicio: titulo, prata: "" };
  const corte = palavras.length > 5 ? 3 : 2;
  return {
    inicio: palavras.slice(0, -corte).join(" ") + " ",
    prata: palavras.slice(-corte).join(" "),
  };
}

/**
 * Cabeçalho de seção: sobretítulo (rótulo do menu, quando a seção está nele),
 * h2 em serifa com o fecho em prata e um parágrafo de apoio opcional.
 */
export function Titulo({ id, children, apoio, centrado = false, className = "" }: TituloProps) {
  const rotulo = NAV.find((item) => item.href === `#${id}`)?.rotulo;
  const { inicio, prata } = comPrata(children);
  return (
    <div className={`${centrado ? "mx-auto text-center" : ""} ${className}`}>
      {rotulo ? <Sobretitulo centrado={centrado}>{rotulo}</Sobretitulo> : null}
      <h2 id={`${id}-titulo`} className={`text-h2 text-hi ${rotulo ? "mt-4" : ""}`}>
        {inicio}
        {prata ? <span className="fb-prata">{prata}</span> : null}
      </h2>
      {apoio ? (
        <p className={`mt-5 text-body font-light text-mid sm:mt-6 ${centrado ? "mx-auto" : ""}`}>
          {apoio}
        </p>
      ) : null}
    </div>
  );
}
