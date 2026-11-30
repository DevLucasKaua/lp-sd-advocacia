import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { FundoImagem } from "@/ui/FundoImagem";
import { Parallax } from "@/ui/Parallax";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Duotone } from "../ui/Duotone";
import { Ornamento } from "../ui/TituloSecao";

type Props = { id: string; dados: DadosDe<"destaque"> };

/**
 * Faixa full-bleed que repete o tratamento do hero: foto de apoio em duotone
 * com parallax, véu da tinta e, no centro, filete com losango, a frase em
 * Bodoni e o botão cheio.
 */
export function Destaque({ id, dados }: Props) {
  const fundo = conteudo.imagens.apoio[1] ?? conteudo.imagens.apoio[0] ?? conteudo.imagens.hero;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-escuro=""
      className="relative overflow-hidden bg-carbon py-24 sm:py-32"
    >
      <Parallax amplitude={7} className="absolute inset-0">
        <Duotone className="absolute inset-0" intensidade={0.5}>
          <FundoImagem imagem={fundo} camada="nenhum" />
        </Duotone>
      </Parallax>
      <div aria-hidden className="veu-marca absolute inset-0" />

      <div className="gutter relative mx-auto flex max-w-6xl flex-col items-center text-center">
        <Reveal className="flex flex-col items-center">
          <Ornamento />
          <h2
            id={`${id}-titulo`}
            className="mt-7 max-w-3xl font-display text-[clamp(1.75rem,1.1rem+3vw,3.25rem)] leading-[1.15] font-normal text-hi"
          >
            {dados.frase}
          </h2>
          {dados.apoio ? (
            <p className="mt-6 max-w-[56ch] text-lead text-hi/85">{dados.apoio}</p>
          ) : null}
          <Botao href={linkDoCta(dados.cta)} externo className="mt-9">
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
