import { conteudo, INSTAGRAM_URL, linkDoCta, urlMapa } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { EnderecoEmail } from "@/ui/EnderecoEmail";
import { Figura } from "@/ui/Figura";
import { Email, Instagram, Mapa, WhatsApp } from "@/ui/Icones";
import { Reveal, RevealGroup, RevealItem } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { Magnetico } from "../ui/Magnetico";
import { Palavras } from "../ui/Palavras";
import { RevelaClip } from "../ui/RevelaClip";

type Props = { id: string; dados: DadosDe<"contato"> };

/**
 * Fecho: o título grande e o botão principal à esquerda, a foto mais
 * descontraída do advogado à direita abrindo por clip-path, e os canais em
 * linhas de fio fino.
 */
export function Contato({ id, dados }: Props) {
  const { contato, imagens } = conteudo;
  const foto = imagens.apoio[2] ?? imagens.retrato;
  const endereco = contato.endereco;
  const enderecoTexto = endereco
    ? `${endereco.logradouro}${endereco.bairro ? `, ${endereco.bairro}` : ""}, ${endereco.cidade}/${endereco.uf}`
    : null;

  const canais = [
    {
      icone: <WhatsApp className="size-4" />,
      rotulo: contato.telefoneExibicao,
      href: linkDoCta(dados.cta),
      externo: true,
    },
    contato.email
      ? {
          icone: <Email className="size-4" />,
          rotulo: <EnderecoEmail email={contato.email} />,
          href: `mailto:${contato.email}`,
          externo: false,
        }
      : null,
    INSTAGRAM_URL
      ? {
          icone: <Instagram className="size-4" />,
          rotulo: contato.instagramUsuario,
          href: INSTAGRAM_URL,
          externo: true,
        }
      : null,
    enderecoTexto
      ? {
          icone: <Mapa className="size-4" />,
          rotulo: enderecoTexto,
          href: urlMapa(enderecoTexto),
          externo: true,
        }
      : null,
  ].filter((c) => c !== null);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="mt-grao gutter relative isolate overflow-hidden bg-canvas py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto grid max-w-[1500px] items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <div>
          <h2
            id={`${id}-titulo`}
            className="max-w-[16ch] font-display text-[clamp(2.2rem,1rem+4.4vw,5rem)] leading-[1.04] text-hi"
          >
            <Palavras texto={dados.titulo} />
          </h2>
          <Reveal>
            <p className="mt-8 max-w-[46ch] text-lead text-mid">{dados.apoio}</p>
          </Reveal>
          <Reveal>
            <Magnetico className="mt-10 inline-block">
              <Botao href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</Botao>
            </Magnetico>
          </Reveal>

          <RevealGroup como="ul" className="mt-14 border-t border-line">
            {canais.map((canal) => (
              <RevealItem como="li" key={canal.href} className="border-b border-line">
                <a
                  href={canal.href}
                  {...(canal.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex min-h-16 items-center gap-5 py-3 text-hi"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line-2 text-mid transition-colors duration-500 ease-dvsy group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                    {canal.icone}
                  </span>
                  <span className="[overflow-wrap:anywhere] transition-transform duration-500 ease-dvsy group-hover:translate-x-1.5">
                    {canal.rotulo}
                  </span>
                </a>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <RevelaClip className="aspect-[4/5] w-full rounded-t-[999px] bg-panel">
          <Figura
            imagem={foto}
            sizes="(min-width: 1024px) 36vw, 92vw"
            className="object-[50%_15%]"
          />
        </RevelaClip>
      </div>
    </section>
  );
}
