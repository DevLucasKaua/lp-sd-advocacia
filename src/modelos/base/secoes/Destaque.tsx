import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Botao } from "@/ui/Botao";
import { FundoImagem } from "@/ui/FundoImagem";
import { Parallax } from "@/ui/Parallax";
import { Reveal } from "@/ui/Reveal";

type Props = { id: string; dados: DadosDe<"destaque"> };

/** Faixa full-bleed com uma frase grande sobre foto tratada (o "DarkSplit" da família C). */
export function Destaque({ id, dados }: Props) {
  const fundo = conteudo.imagens.apoio[1] ?? conteudo.imagens.apoio[0] ?? conteudo.imagens.hero;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <Parallax amplitude={7} className="absolute inset-0">
        <FundoImagem imagem={fundo} camada="duplo" veu={35} />
      </Parallax>
      <div className="gutter relative mx-auto max-w-[1440px]">
        <Reveal>
          <h2 id={`${id}-titulo`} className="max-w-[24ch] text-h2 text-hi">
            {dados.frase}
          </h2>
          {dados.apoio ? (
            <p className="mt-6 max-w-[56ch] text-lead text-hi/85">{dados.apoio}</p>
          ) : null}
          <Botao href={linkDoCta(dados.cta)} externo className="mt-10">
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
