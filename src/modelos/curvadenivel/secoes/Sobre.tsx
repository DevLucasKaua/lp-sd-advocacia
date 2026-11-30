import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { WhatsApp } from "@/ui/Icones";
import { Botao } from "../ui/Botao";
import { ComEnfase } from "../ui/Enfase";
import { Ficha } from "../ui/Ficha";
import { Fio } from "../ui/Fio";
import { rotuloDaSecao, sementeDe } from "../ui/indice";
import { Retrato } from "../ui/Retrato";
import { Reveal } from "../ui/Revela";
import { Rotulo } from "../ui/Rotulo";

type Props = { id: string; dados: DadosDe<"sobre"> };

/**
 * O escritório: o retrato redondo com os anéis de curva de nível à
 * esquerda e o texto à direita, com os fatos num quadro de legenda.
 */
export function Sobre({ id, dados }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <Fio semente={`fio:${id}`} />
        <div className="mt-5 grid items-center gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="mx-auto w-full max-w-[26rem] md:col-span-5 md:max-w-none lg:col-span-5">
            <Retrato semente={sementeDe("retrato")} />
          </Reveal>

          <Reveal
            atraso={0.1}
            className="md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7"
          >
            <Rotulo texto={rotuloDaSecao(id, dados.eyebrow, "Escritório")} />
            <h2 id={`${id}-titulo`} className="mt-6 max-w-[20ch] text-h2 text-hi md:mt-8">
              <ComEnfase texto={dados.titulo} enfase={dados.enfase} />
            </h2>
            <div className="mt-8 flex max-w-[62ch] flex-col gap-5 text-body text-mid">
              {dados.paragrafos.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
            {dados.fatos?.length ? (
              <Ficha
                className="mt-10 max-w-[40rem]"
                linhas={dados.fatos.map((f, i) => ({
                  chave: f.rotulo ?? `Dado ${i + 1}`,
                  valor: f.legenda ? `${f.valor} (${f.legenda})` : f.valor,
                }))}
              />
            ) : null}
            <Botao
              href={linkDoCta(dados.cta)}
              icone={<WhatsApp className="size-4" />}
              className="mt-10"
            >
              {dados.cta.rotulo}
            </Botao>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
