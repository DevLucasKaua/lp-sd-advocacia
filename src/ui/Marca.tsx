import { conteudo } from "@/conteudo/carregar";

type MarcaProps = {
  className?: string;
  /** topo (cabeçalho) ou rodape; o rodapé é sempre maior que o topo. */
  variante?: "topo" | "rodape";
  /** fundo escuro atrás da marca (logo muito escura ganha placa clara; sem ele, logo muito branca ganha placa escura). */
  sobreEscuro?: boolean;
};

const ALTURA = {
  topo: "h-10 max-w-[56vw] sm:h-14 sm:max-w-[280px]",
  rodape: "h-16 max-w-[72vw] sm:h-20 sm:max-w-[340px]",
};

/**
 * Logotipo do escritório. Com `imagens.logo` presente, sai o arquivo enviado
 * pelo cliente (scripts/imagens.mjs tira o fundo sólido e normaliza); sem
 * logo, sai o nome curto em tipografia de display, que é o que a maioria dos
 * escritórios pequenos tem.
 */
export function Marca({ className = "", variante = "topo", sobreEscuro = false }: MarcaProps) {
  const { logo } = conteudo.imagens;
  if (logo) {
    // logo de um tom só que sumiria no fundo: a versão recolorida no tom
    // oposto (Bara: logo branca no rodapé claro), sem placa
    const recolorida =
      sobreEscuro && logo.tom === "escuro"
        ? logo.variantes?.clara
        : !sobreEscuro && logo.tom === "claro"
          ? logo.variantes?.escura
          : undefined;
    const imagem = (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={recolorida ?? logo.src}
        alt={conteudo.escritorio.nome}
        width={logo.largura}
        height={logo.altura}
        decoding="async"
        fetchPriority={variante === "topo" ? "high" : "auto"}
        loading={variante === "topo" ? "eager" : "lazy"}
        className={`w-auto object-contain object-left ${ALTURA[variante]} ${className}`}
      />
    );
    // logo com muito preto sobre fundo escuro, ou muito branco sobre fundo
    // claro, some: ganha uma placa no tom oposto
    if (recolorida) return imagem;
    if (sobreEscuro && logo.tom === "escuro") {
      return <span className="inline-flex rounded-lg bg-white/95 px-3 py-2">{imagem}</span>;
    }
    if (!sobreEscuro && logo.tom === "claro") {
      return <span className="inline-flex rounded-lg bg-[#141414] px-3 py-2">{imagem}</span>;
    }
    return imagem;
  }
  return (
    <span
      className={`block truncate font-display uppercase text-hi ${
        variante === "rodape"
          ? "text-h3 tracking-[0.12em] sm:text-h2"
          : // no topo o nome curto tem teto de largura, como a logo: um nome de
            // 40 letras empurrava o botão de menu para fora em 390 e 1024 px
            "max-w-[52vw] text-[0.95rem] tracking-[0.1em] sm:max-w-[min(40vw,420px)] sm:text-h3 sm:tracking-[0.12em]"
      } ${className}`}
      title={conteudo.escritorio.nomeCurto}
    >
      {conteudo.escritorio.nomeCurto}
    </span>
  );
}
