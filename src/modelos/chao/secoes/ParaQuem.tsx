import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { WhatsApp } from "@/ui/Icones";
import { Botao } from "../ui/Botao";
import { Cabeca } from "../ui/Cabeca";
import { Reveal, RevealGroup, RevealItem } from "../ui/Revela";
import { classeSecao, miolo } from "../ui/estilos";

type Props = { id: string; dados: DadosDe<"paraQuem"> };

/**
 * Para quem: cada situação numa linha da página, o título em Fraunces à
 * esquerda e a explicação à direita, como as linhas de um memorial. O
 * fechamento e o botão vêm depois, alinhados à coluna do texto.
 */
export function ParaQuem({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={classeSecao}>
      <div className={miolo}>
        <Cabeca
          id={id}
          titulo={dados.titulo}
          eyebrow={dados.eyebrow}
          introducao={dados.introducao}
        />
        <RevealGroup como="ul" className="mt-12 border-b border-line md:mt-16">
          {dados.situacoes.map((s) => (
            <RevealItem
              key={s.titulo}
              como="li"
              className="grid gap-x-8 gap-y-3 border-t border-line py-7 md:grid-cols-12"
            >
              <h3 className="flex gap-4 text-[clamp(1.3rem,1.15rem+0.6vw,1.75rem)] leading-tight text-hi md:col-span-6 lg:col-span-5">
                <span aria-hidden className="ch-marco mt-[0.4em] inline-block size-2.5 shrink-0" />
                {s.titulo}
              </h3>
              <p className="max-w-[56ch] text-body text-mid md:col-span-6 lg:col-span-6 lg:col-start-7">
                {s.apoio}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-12 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-6 md:col-start-7">
            {dados.fechamento ? (
              <p className="max-w-[48ch] text-lead text-hi">{dados.fechamento}</p>
            ) : null}
            <Botao
              href={linkDoCta(dados.cta)}
              icone={<WhatsApp className="size-4" />}
              className={dados.fechamento ? "mt-8" : ""}
            >
              {dados.cta.rotulo}
            </Botao>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
