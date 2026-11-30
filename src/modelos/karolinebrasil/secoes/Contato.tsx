import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Email, WhatsApp } from "@/ui/Icones";
import { Reveal } from "@/ui/Reveal";
import { BotaoCta } from "../ui/BotaoCta";
import { Etiqueta } from "../ui/Etiqueta";
import { Fita } from "../ui/Fita";
import { FOTO_CONTATO } from "../ui/fotos";
import { FotoRevelada } from "../ui/FotoRevelada";
import { rotuloDaSecao } from "../ui/rotulo";
import { textoDasFitas } from "../ui/TransicaoFitas";
import { EnderecoEmail } from "@/ui/EnderecoEmail";

type Props = { id: string; dados: DadosDe<"contato"> };

/**
 * "Seja parte" da origem: duas fitas diagonais cruzam o fundo creme e por
 * cima fica um cartão em duas metades, texto com o apoio numa régua lateral e
 * o botão, e a foto que se abre num círculo.
 */
export function Contato({ id, dados }: Props) {
  const { contato } = conteudo;
  const texto = textoDasFitas();

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative overflow-hidden bg-canvas py-24 md:py-28"
    >
      <div className="absolute top-[30%] left-1/2 w-[130vw] -translate-x-1/2 -rotate-[7deg] opacity-95">
        <Fita variante="clara" reversa {...texto} className="border-y border-line/50" />
      </div>
      <div className="absolute top-[58%] left-1/2 w-[130vw] -translate-x-1/2 rotate-[5deg]">
        <Fita variante="escura" {...texto} />
      </div>

      <Reveal className="relative mx-auto grid max-w-[1110px] grid-cols-1 overflow-hidden rounded-2xl bg-panel shadow-[0_30px_70px_-35px_rgba(0,0,0,0.4)] md:grid-cols-2">
        <div className="flex flex-col justify-center px-7 py-14 md:px-[4.5rem] md:py-20">
          <Etiqueta className="self-start">{rotuloDaSecao(id, "Contato")}</Etiqueta>
          <h2 id={`${id}-titulo`} className="mt-7 text-h2 text-hi">
            {dados.titulo}
          </h2>
          <p className="mt-7 border-l-[3px] border-(--kb-destaque) pl-3 text-body text-mid">
            {dados.apoio}
          </p>
          <BotaoCta href={linkDoCta(dados.cta)} className="mt-9 w-full max-w-sm">
            <WhatsApp className="size-5 shrink-0" />
            {dados.cta.rotulo}
          </BotaoCta>
          <ul className="mt-6 flex flex-col gap-1 text-small text-mid">
            <li className="flex min-h-11 items-center gap-3">
              <WhatsApp className="size-4 shrink-0 text-(--kb-destaque)" />
              {contato.telefoneExibicao}
            </li>
            {contato.email ? (
              <li>
                <a
                  href={`mailto:${contato.email}`}
                  className="inline-flex min-h-11 items-center gap-3 [overflow-wrap:anywhere] hover:text-hi"
                >
                  <Email className="size-4 shrink-0 text-(--kb-destaque)" />
                  <EnderecoEmail email={contato.email} />
                </a>
              </li>
            ) : null}
          </ul>
        </div>
        <div className="relative h-[440px] md:h-auto md:min-h-[600px]">
          <FotoRevelada imagem={FOTO_CONTATO} />
        </div>
      </Reveal>
    </section>
  );
}
