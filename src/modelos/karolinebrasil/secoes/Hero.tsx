import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { Figura } from "@/ui/Figura";
import { BotaoCta } from "../ui/BotaoCta";
import { FOTO_HERO } from "../ui/fotos";
import { PreloadFontes } from "../ui/PreloadFontes";
import { Selo } from "../ui/Selo";

type Props = { id: string; dados: DadosDe<"hero"> };

/**
 * Hero da origem: texto à esquerda sobre o creme, a pessoa recortada à
 * direita sentada na base da seção, dois círculos de fio ao fundo, um blush
 * do acento subindo da base e a faixa das áreas rolando embaixo. Sem recorte,
 * o retrato entra num arco com o mesmo fio. Server component: o h1 e a foto
 * são o LCP e nada aqui nasce invisível.
 */
export function Hero({ id, dados }: Props) {
  const { escritorio, imagens } = conteudo;
  const areas = escritorio.areas.map((area, i) => `${String(i + 1).padStart(2, "0")}. ${area}`);
  const recorte = imagens.recorte;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative flex flex-col overflow-hidden bg-canvas lg:min-h-[100svh]"
    >
      <PreloadFontes />
      <div
        aria-hidden
        className="pointer-events-none absolute top-10 -right-40 size-[750px] rounded-full border border-line/70"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 -right-20 size-[550px] rounded-full border border-line/50"
      />
      <div
        aria-hidden
        className="kb-blush pointer-events-none absolute inset-x-0 bottom-0 h-[340px]"
      />

      <div className="gutter relative mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 gap-6 pt-28 sm:pt-32 md:grid-cols-2 md:gap-8 lg:pt-28">
        <div className="z-10 flex flex-col justify-center pb-2 md:pb-20">
          <h1 id={`${id}-titulo`} className="text-display text-hi md:max-w-xl">
            <span className="md:block">{dados.tituloLinhaUm}</span>
            {dados.tituloLinhaDois ? (
              <>
                {" "}
                <span className="md:block">{dados.tituloLinhaDois}</span>
              </>
            ) : null}
          </h1>

          <p className="mt-6 max-w-md text-lead font-semibold text-(--kb-destaque-escuro)">
            {dados.subtitulo}
          </p>

          <BotaoCta href={linkDoCta(dados.cta)} className="mt-9 w-full max-w-sm">
            {dados.cta.rotulo}
          </BotaoCta>
        </div>

        <div className="relative flex items-end justify-center md:justify-end">
          {recorte ? (
            // altura definida: com largura e altura automáticas a foto nasce
            // com 0 px até carregar e empurra a página (CLS 0,19 em 375 px)
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={srcDe(recorte)}
              srcSet={srcSetDe(recorte)}
              sizes="(min-width: 768px) 50vw, 100vw"
              alt={recorte.alt}
              width={recorte.maior}
              height={recorte.altura}
              decoding="async"
              loading="eager"
              fetchPriority="high"
              className="relative z-10 h-[440px] w-auto max-w-full object-contain object-bottom md:h-[min(680px,calc(100svh-9rem))]"
            />
          ) : FOTO_HERO ? (
            <div className="relative z-10 mb-8 aspect-4/5 w-full max-w-[420px] overflow-hidden rounded-t-full border border-line bg-panel shadow-[0_30px_60px_-35px_rgba(0,0,0,0.45)] md:mb-16">
              <Figura imagem={FOTO_HERO} sizes="(min-width: 768px) 420px, 100vw" />
            </div>
          ) : null}
        </div>
      </div>

      <ul className="sr-only">
        {escritorio.areas.map((area) => (
          <li key={area}>{area}</li>
        ))}
      </ul>
      <div
        aria-hidden
        className="relative z-20 w-full overflow-hidden border-t border-line/50 bg-(--kb-creme-suave) py-5"
      >
        <div className="kb-trilha items-center">
          {[0, 1].map((copia) => (
            <div key={copia} className="flex shrink-0 items-center">
              {areas.map((area) => (
                <div key={`${copia}-${area}`} className="flex shrink-0 items-center">
                  <span className="px-10 font-display text-[0.9rem] tracking-[0.14em] whitespace-nowrap text-low uppercase">
                    {area}
                  </span>
                  <Selo className="h-8 w-12 shrink-0 text-(--kb-selo)" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
