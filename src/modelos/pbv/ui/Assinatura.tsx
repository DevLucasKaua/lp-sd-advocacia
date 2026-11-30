import { conteudo } from "@/conteudo/carregar";

type Props = { variante?: "topo" | "rodape"; className?: string };

/** Segunda linha da assinatura e do carimbo: a praça do escritório. */
export function linhaDeApoio(): string {
  const endereco = conteudo.contato.endereco;
  return endereco ? `${endereco.cidade}/${endereco.uf}` : "Advocacia";
}

/**
 * A assinatura das artes de origem: o nome curto pesado em caixa alta sobre
 * uma linha fina (a praça), centralizados. Sem logotipo enviado, é ela que
 * identifica a marca no cabeçalho e no rodapé.
 */
export function Assinatura({ variante = "topo", className = "" }: Props) {
  const grande = variante === "rodape";
  return (
    <span
      className={`inline-flex flex-col items-center leading-none text-hi ${grande ? "" : "max-w-[52vw] sm:max-w-[min(40vw,420px)]"} ${className}`}
      title={conteudo.escritorio.nome}
    >
      <span
        className={`max-w-full truncate font-extrabold tracking-[0.02em] uppercase ${grande ? "text-[1.9rem] sm:text-[2.3rem]" : "text-[1.05rem] sm:text-[1.2rem]"}`}
      >
        {conteudo.escritorio.nomeCurto}
      </span>
      <span
        className={`font-normal ${grande ? "mt-1.5 text-[1.15rem] sm:text-[1.35rem]" : "mt-1 text-[0.8rem] sm:text-[0.88rem]"}`}
      >
        {linhaDeApoio()}
      </span>
    </span>
  );
}
