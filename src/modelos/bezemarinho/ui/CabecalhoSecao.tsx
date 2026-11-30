import { Rotulo } from "./Rotulo";

type CabecalhoSecaoProps = {
  id: string;
  rotulo: string;
  titulo: string;
  apoio?: string;
  escuro?: boolean;
  alinhar?: "centro" | "inicio";
};

/** Rótulo, h2 e subtítulo centrados, com 720px de largura (section__header). */
export function CabecalhoSecao({
  id,
  rotulo,
  titulo,
  apoio,
  escuro = false,
  alinhar = "centro",
}: CabecalhoSecaoProps) {
  return (
    <div className={`max-w-[720px] ${alinhar === "centro" ? "mx-auto text-center" : ""}`}>
      <Rotulo escuro={escuro}>{rotulo}</Rotulo>
      <h2 id={`${id}-titulo`} className={`mt-4 text-h2 ${escuro ? "text-(--bm-luz)" : "text-hi"}`}>
        {titulo}
      </h2>
      {apoio ? (
        <p className={`mt-4 text-lead ${escuro ? "text-(--bm-luz-mid)" : "text-mid"}`}>{apoio}</p>
      ) : null}
    </div>
  );
}
