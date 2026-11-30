import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Moldura } from "../ui/Moldura";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/**
 * Tríptico da origem: foto à esquerda, bloco central com título, situações
 * em réguas e botão, foto à direita. Com uma só foto de apoio o tríptico
 * vira díptico; sem nenhuma, a foto do hero ocupa a esquerda.
 */
export function ParaQuem({ id, dados }: Props) {
  const { apoio, hero } = conteudo.imagens;
  const esquerda = apoio[0] ?? hero;
  const direita = apoio[1];
  const tamanhos = "(min-width: 1024px) 25vw, 100vw";
  const moldura = "aspect-[4/3] w-full lg:aspect-[4/5]";
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 md:py-20 lg:py-28">
      <div
        className={`mx-auto max-w-6xl lg:grid lg:items-center lg:gap-10 ${
          direita ? "lg:grid-cols-[1fr_1.6fr_1fr]" : "lg:grid-cols-[1fr_1.6fr]"
        }`}
      >
        <Reveal como="figure">
          <Moldura imagem={esquerda} sizes={tamanhos} className={moldura} />
        </Reveal>

        <div className="mt-10 lg:mt-0">
          <Reveal className="mx-auto max-w-2xl">
            <Titulo id={`${id}-titulo`} centralizado>
              {dados.titulo}
            </Titulo>
          </Reveal>
          <RevealGroup como="ul" className="mx-auto mt-8 max-w-xl border-t border-line">
            {dados.situacoes.map((item) => (
              <RevealItem key={item.titulo} como="li" className="border-b border-line py-4">
                <h3 className="font-sans text-body font-medium text-hi">{item.titulo}</h3>
                <p className="mt-1 text-small text-mid">{item.apoio}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-8 flex justify-center">
            <Botao href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</Botao>
          </Reveal>
        </div>

        {direita ? (
          <Reveal como="figure" className="mt-10 lg:mt-0">
            <Moldura imagem={direita} sizes={tamanhos} className={moldura} />
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
