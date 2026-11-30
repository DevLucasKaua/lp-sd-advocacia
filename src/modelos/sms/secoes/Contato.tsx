import { conteudo, linkDoCta } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { WhatsApp } from "@/ui/Icones";
import { Figura } from "@/ui/Figura";
import { Reveal } from "@/ui/Reveal";
import { Fatos } from "../ui/Fatos";
import { Palavras } from "../ui/Palavras";
import { Rotulo } from "../ui/Rotulo";
import { fotoDoAmbiente } from "../ui/equipe";
import { marcaDaSecao } from "../ui/secao";
import { CLASSES_VERDE, HOVER_VERDE, WHATSAPP_VERDE } from "../ui/whatsapp";

type Props = { id: string; dados: DadosDe<"contato"> };

/**
 * Fecho com uma ação só: o título enorme e uma barra inteira do acento que
 * abre o WhatsApp, com o número escrito. Não usa o formulário opcional do
 * schema (a conversa começa no WhatsApp).
 */
export function Contato({ id, dados }: Props) {
  const { rotulo } = marcaDaSecao(id, "Contato");
  const { contato } = conteudo;
  const ambiente = fotoDoAmbiente();
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="mf-grao gutter relative isolate overflow-hidden border-t border-line bg-canvas py-24 sm:py-36"
    >
      {ambiente ? (
        <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[52%]">
          <Figura
            imagem={ambiente}
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-[50%_20%] opacity-55 lg:opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-canvas via-canvas/70 to-canvas/10 lg:via-canvas/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-canvas/60" />
        </div>
      ) : null}
      <div className="relative z-10 mx-auto max-w-[1680px]">
        <Rotulo>{dados.eyebrow ?? rotulo}</Rotulo>
        <h2
          id={`${id}-titulo`}
          className="mf-display mt-6 max-w-[14ch] text-[clamp(3rem,1rem+8vw,10rem)] text-hi"
        >
          <Palavras texto={dados.titulo} enfase={dados.enfase} />
        </h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <Reveal>
            <p className="max-w-[44ch] text-lead text-mid">{dados.apoio}</p>
          </Reveal>
          <Reveal>
            <a
              href={linkDoCta(dados.cta)}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative isolate flex min-h-24 items-center justify-between gap-6 overflow-hidden px-6 py-5 sm:min-h-32 sm:px-10 ${
                WHATSAPP_VERDE ? CLASSES_VERDE : "sms-vidro text-hi"
              }`}
            >
              <span
                aria-hidden
                className={`absolute inset-0 -z-10 translate-y-full transition-transform duration-700 ease-dvsy group-hover:translate-y-0 ${
                  WHATSAPP_VERDE ? HOVER_VERDE : "bg-accent"
                }`}
              />
              <span
                className={`flex flex-col gap-1 transition-colors duration-700 ${
                  WHATSAPP_VERDE ? "" : "group-hover:text-on-accent"
                }`}
              >
                <span className="mf-display text-[clamp(1.8rem,1.2rem+2vw,3.2rem)]">
                  {dados.cta.rotulo}
                </span>
                <span className="mf-tecnico">{contato.telefoneExibicao}</span>
              </span>
              <span
                className={`grid size-14 shrink-0 place-items-center rounded-full border border-current transition-[transform,color] duration-700 ease-dvsy group-hover:rotate-[-8deg] sm:size-20 ${
                  WHATSAPP_VERDE ? "" : "group-hover:text-on-accent"
                }`}
              >
                <WhatsApp className="size-6 sm:size-8" />
              </span>
            </a>
          </Reveal>
        </div>
        <Fatos fatos={dados.fatos} className="mt-14" />
      </div>
    </section>
  );
}
