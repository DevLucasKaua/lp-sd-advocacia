import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { WhatsApp } from "@/ui/Icones";
import { Botao } from "../ui/Botao";
import { ComEnfase } from "../ui/Enfase";
import { Ficha, type LinhaFicha } from "../ui/Ficha";
import { sementeDe } from "../ui/indice";
import { Relevo } from "../ui/Relevo";
import { Reveal } from "../ui/Revela";
import { Rotulo } from "../ui/Rotulo";

type Props = { id: string; dados: DadosDe<"destaque"> };

/**
 * A faixa da mata: a frase em corpo grande sobre um recorte maior do relevo
 * do escritório (mais cotas, mais perto), com a linha de destaque correndo
 * pela metade direita, longe do texto. Chamada e fatos num quadro de
 * legenda ao lado do botão.
 */
export function Destaque({ id, dados }: Props) {
  const linhas: LinhaFicha[] = [
    ...(dados.chamada ? [{ chave: dados.chamada.kicker, valor: dados.chamada.valor }] : []),
    ...(dados.fatos ?? []).map((f, i) => ({ chave: f.rotulo ?? `Dado ${i + 1}`, valor: f.valor })),
  ];
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-inverso
      className="gutter relative overflow-hidden py-24 md:py-32 lg:py-40"
    >
      <Relevo
        semente={sementeDe("destaque")}
        proporcao={1.6}
        linhas={11}
        elevacoes={6}
        malha={64}
        faixaDestaque={{ x0: 0.62, x1: 1, y0: 0.05, y1: 0.95 }}
        respira
        suave
        className="absolute inset-0 h-full w-full"
      />
      <div className="relative mx-auto grid max-w-[1440px] gap-12 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-11 lg:col-span-7">
          <Rotulo texto={`${conteudo.escritorio.nomeCurto}, ${OAB}`} />
          <h2
            id={`${id}-titulo`}
            className="mt-8 max-w-[22ch] text-[length:var(--cn-text-frase)] leading-[1.03] tracking-[-0.04em] text-hi md:mt-12"
          >
            <ComEnfase texto={dados.frase} enfase={dados.enfase} />
          </h2>
        </Reveal>
        <Reveal atraso={0.1} className="md:col-span-8 lg:col-span-5 lg:col-start-1">
          {dados.apoio ? <p className="text-lead text-mid">{dados.apoio}</p> : null}
          {linhas.length ? <Ficha className="mt-8" linhas={linhas} /> : null}
          <Botao
            href={linkDoCta(dados.cta)}
            icone={<WhatsApp className="size-4" />}
            className="mt-10"
          >
            {dados.cta.rotulo}
          </Botao>
        </Reveal>
      </div>
    </section>
  );
}
