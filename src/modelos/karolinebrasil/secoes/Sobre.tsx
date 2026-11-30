import { linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Figura } from "@/ui/Figura";
import { Reveal } from "@/ui/Reveal";
import { BotaoCta } from "../ui/BotaoCta";
import { Etiqueta } from "../ui/Etiqueta";
import { FOTOS_SOBRE } from "../ui/fotos";
import { SetaBaixo } from "../ui/Icones";
import { rotuloDaSecao } from "../ui/rotulo";

type Props = { id: string; dados: DadosDe<"sobre"> };

const sombra = "shadow-[0_20px_45px_-25px_rgba(0,0,0,0.35)]";

/**
 * "Conheça" da origem: painel creme-suave de cantos largos com um recorte no
 * topo (a seta) e um bojo na base, e dentro um xadrez de texto e foto: texto
 * e foto em cima, foto e texto embaixo. Os parágrafos se dividem entre os
 * dois blocos de texto; o CTA fecha o segundo.
 */
export function Sobre({ id, dados }: Props) {
  const meio = Math.ceil(dados.paragrafos.length / 2);
  const primeiros = dados.paragrafos.slice(0, meio);
  const demais = dados.paragrafos.slice(meio);
  const [foto1, foto2] = FOTOS_SOBRE;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative bg-canvas px-3 py-6 md:px-10"
    >
      <div className="relative mx-auto max-w-[1330px] rounded-3xl bg-(--kb-creme-suave) px-6 py-16 md:px-20 md:py-24">
        <div aria-hidden className="absolute top-0 left-1/2 -translate-x-1/2">
          <div className="flex h-12 w-24 items-start justify-center rounded-b-full bg-canvas pt-1.5">
            <SetaBaixo className="size-5 text-(--kb-destaque)" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
          <Reveal>
            <Etiqueta>{rotuloDaSecao(id, "Sobre")}</Etiqueta>
            <h2 id={`${id}-titulo`} className="mt-6 text-h2 text-hi">
              {dados.titulo}
            </h2>
            {primeiros.map((p) => (
              <p key={p} className="mt-6 text-body leading-loose text-mid">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal className="flex items-center">
            <div className={`h-[340px] w-full overflow-hidden rounded-md md:h-[420px] ${sombra}`}>
              <Figura
                imagem={foto1}
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-top"
              />
            </div>
          </Reveal>

          <Reveal className="order-last flex items-center md:order-none">
            <div className={`h-[300px] w-full overflow-hidden rounded-md md:h-[340px] ${sombra}`}>
              <Figura
                imagem={foto2}
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-[center_25%]"
              />
            </div>
          </Reveal>

          <Reveal className="flex flex-col justify-center">
            {demais.map((p) => (
              <p key={p} className="mb-6 text-body leading-loose text-mid">
                {p}
              </p>
            ))}
            <BotaoCta href={linkDoCta(dados.cta)} className="w-full max-w-sm">
              {dados.cta.rotulo}
            </BotaoCta>
          </Reveal>
        </div>

        <div
          aria-hidden
          className="absolute bottom-0 left-1/2 h-10 w-36 -translate-x-1/2 rounded-t-full bg-canvas"
        />
      </div>
    </section>
  );
}
