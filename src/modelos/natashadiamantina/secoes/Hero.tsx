import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { FundoImagem } from "@/ui/FundoImagem";
import { WhatsApp } from "@/ui/Icones";
import { Folha } from "../ui/Icones";
import { Pilula } from "../ui/Pilula";
import { comItalico } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"hero"> };

/** Uma cópia da faixa: as áreas do escritório separadas por uma folha. */
function GrupoDaFaixa() {
  return (
    <ul className="flex shrink-0 items-center">
      {conteudo.escritorio.areas.map((area) => (
        <li
          key={area}
          className="flex shrink-0 items-center gap-6 px-6 font-display text-[clamp(1.05rem,0.95rem+0.45vw,1.45rem)] whitespace-nowrap text-hi md:gap-8 md:px-8"
        >
          {area}
          <Folha className="size-4 shrink-0 text-mid/70" />
        </li>
      ))}
    </ul>
  );
}

/**
 * Canvas sólido à esquerda, onde vive o texto, e a foto entrando em degradê
 * pela direita (máscara em tokens.css). Server component de propósito: o h1
 * e a foto são o LCP; as linhas do título entram por animação CSS, que só
 * existe com movimento permitido. Fecha com a faixa contínua das áreas.
 */
export function Hero({ id, dados }: Props) {
  const linhas = [dados.tituloLinhaUm, dados.tituloLinhaDois].filter((linha): linha is string =>
    Boolean(linha),
  );
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-canvas pt-16 md:pt-20"
    >
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <div className="nd-hero-foto absolute inset-0">
          <FundoImagem
            imagem={conteudo.imagens.hero}
            prioritario
            camada="nenhum"
            posicao="object-[center_42%]"
          />
        </div>
        <div className="nd-hero-veu absolute inset-0" />
      </div>

      <div className="gutter relative mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center py-14 md:py-20">
        <div className="max-w-[52rem]">
          <h1 id={`${id}-titulo`} className="max-w-[26ch] font-display text-display text-hi">
            {linhas.map((linha, indice) => (
              <span
                key={linha}
                className="nd-linha block"
                style={{ "--nd-atraso": `${indice * 0.09}s` } as React.CSSProperties}
              >
                {indice === linhas.length - 1 ? comItalico(linha) : linha}
              </span>
            ))}
          </h1>

          <p className="mt-7 max-w-[44ch] text-lead text-hi">{dados.subtitulo}</p>

          <div className="mt-10 flex flex-col items-start gap-x-8 gap-y-5 sm:flex-row sm:flex-wrap sm:items-center">
            <Pilula
              href={linkDoCta(dados.cta)}
              icone={<WhatsApp className="size-4 shrink-0" />}
              className="w-full sm:w-auto sm:whitespace-nowrap"
            >
              {dados.cta.rotulo}
            </Pilula>
          </div>
        </div>
      </div>

      {/* Repetição visual das áreas que já aparecem em texto: fica fora da
          árvore de acessibilidade. Quatro cópias e a pista anda 50%. */}
      <div
        aria-hidden
        className="nd-faixa relative overflow-hidden border-y border-line bg-carbon py-4 md:py-5"
      >
        <div className="nd-pista">
          <GrupoDaFaixa />
          <GrupoDaFaixa />
          <GrupoDaFaixa />
          <GrupoDaFaixa />
        </div>
      </div>
    </section>
  );
}
