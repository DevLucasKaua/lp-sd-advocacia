import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Reveal } from "@/ui/Reveal";
import { BotaoConversa } from "../ui/BotaoConversa";
import { Retrato } from "../ui/Retrato";
import { Rotulo } from "../ui/Rotulo";

type Props = { id: string; dados: DadosDe<"sobre"> };

/**
 * Bloco institucional da origem: retrato 4:5 à esquerda com a placa flutuante
 * de experiência, e à direita rótulo, título, selo de OAB, parágrafos e o
 * botão verde.
 */
export function Sobre({ id, dados }: Props) {
  const { escritorio, imagens } = conteudo;
  const { advogado } = escritorio;
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="gutter py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <figure className="relative aspect-4/5 overflow-hidden rounded-[22px] border border-hi/12 bg-(--bm-plum) shadow-[0_20px_48px_rgb(62_42_57/0.12)]">
            <Retrato imagem={imagens.retrato} sizes="(min-width: 1024px) 40vw, 100vw" />
            <figcaption className="absolute inset-x-5 bottom-5 rounded-cartao border border-(--bm-champagne)/30 bg-(--bm-plum-dark)/92 px-5 py-4 text-(--bm-luz) backdrop-blur-md">
              <p className="text-h3 font-extrabold text-(--bm-champagne)">
                {advogado.tempoExperiencia ?? escritorio.nomeCurto}
              </p>
              <p className="mt-0.5 text-micro font-semibold tracking-[0.08em] text-(--bm-luz-mid) uppercase">
                {advogado.tratamento} · {OAB}
              </p>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal atraso={0.1} className="flex flex-col items-start gap-5">
          <Rotulo>Quem atende</Rotulo>
          <h2 id={`${id}-titulo`} className="text-h2 text-hi">
            {dados.titulo}
          </h2>
          <p className="inline-flex items-center gap-2 rounded-lg bg-(--bm-terracotta)/12 px-3.5 py-1.5 text-small font-bold text-(--bm-terracotta-texto)">
            {advogado.nome} · {OAB}
          </p>
          {dados.paragrafos.map((p) => (
            <p key={p.slice(0, 40)} className="max-w-[62ch] leading-relaxed text-mid">
              {p}
            </p>
          ))}
          <BotaoConversa href={linkDoCta(dados.cta)} className="mt-2">
            {dados.cta.rotulo}
          </BotaoConversa>
        </Reveal>
      </div>
    </section>
  );
}
