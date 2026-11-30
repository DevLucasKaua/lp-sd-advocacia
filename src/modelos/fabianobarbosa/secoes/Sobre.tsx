import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Figura } from "@/ui/Figura";
import { WhatsApp } from "@/ui/Icones";
import { Parallax } from "@/ui/Parallax";
import { Reveal } from "@/ui/Reveal";
import { Pilula } from "../ui/Pilula";
import { Secao } from "../ui/Secao";
import { Titulo } from "../ui/Titulo";

type Props = { id: string; dados: DadosDe<"sobre"> };

/** "O advogado" da origem: retrato com halo à esquerda (5/12), texto à direita (7/12). O OAB entra aqui. */
export function Sobre({ id, dados }: Props) {
  const { advogado } = conteudo.escritorio;
  return (
    <Secao id={id} variante="faixa">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-3 rounded-cartao bg-linear-to-br from-hi/6 to-transparent blur-sm"
            />
            <Parallax
              amplitude={4}
              className="relative aspect-[3/2] overflow-hidden rounded-cartao shadow-2xl shadow-black/60 ring-1 ring-hi/10 sm:aspect-[4/3] lg:aspect-auto lg:min-h-[28rem]"
            >
              <Figura imagem={conteudo.imagens.retrato} sizes="(min-width: 1024px) 40vw, 100vw" />
            </Parallax>
          </div>
        </Reveal>

        <Reveal atraso={0.1} className="lg:col-span-7">
          <Titulo id={id}>{dados.titulo}</Titulo>
          <p className="micro mt-3 text-low">
            {advogado.nome} · {OAB}
            {advogado.tempoExperiencia ? ` · ${advogado.tempoExperiencia}` : ""}
          </p>
          <div className="mt-7 flex flex-col gap-5 text-body font-light text-mid sm:mt-8">
            {dados.paragrafos.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <Pilula
            href={linkDoCta(dados.cta)}
            externo
            icone={<WhatsApp className="size-5" />}
            className="mt-9 sm:mt-10"
          >
            {dados.cta.rotulo}
          </Pilula>
        </Reveal>
      </div>
    </Secao>
  );
}
