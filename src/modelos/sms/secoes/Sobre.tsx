import { conteudo, linkDoCta, OAB } from "@/conteudo/carregar";
import type { DadosDe } from "@/conteudo/schema";
import { Figura } from "@/ui/Figura";
import { Reveal } from "@/ui/Reveal";
import { Botao } from "../ui/Botao";
import { equipeComRetratos } from "../ui/equipe";
import { Fatos } from "../ui/Fatos";
import { Palavras } from "../ui/Palavras";
import { RevelaClip } from "../ui/RevelaClip";
import { Rotulo } from "../ui/Rotulo";
import { marcaDaSecao } from "../ui/secao";

type Props = { id: string; dados: DadosDe<"sobre"> };

/** Placa de vidro escuro com o nome e o detalhe, sobre o pé da foto (abaixo dela no celular). */
function Placa({ nome, linhas }: { nome: string; linhas: (string | undefined)[] }) {
  return (
    <div className="sms-vidro-escuro relative mx-4 -mt-12 p-5 sm:absolute sm:inset-x-6 sm:bottom-6 sm:mx-0 sm:mt-0 sm:p-6">
      <h3 className="mf-display text-[clamp(1.6rem,1.1rem+1.2vw,2.3rem)] text-hi">{nome}</h3>
      {linhas.filter(Boolean).map((linha) => (
        <p key={linha} className="mt-2 text-[0.98rem] text-hi/80">
          {linha}
        </p>
      ))}
    </div>
  );
}

/**
 * Sobre e equipe numa seção só. Com a equipe em foto (duas pessoas ou mais
 * nas credenciais, cada uma com a foto real em imagens.apoio, na ordem), os
 * sócios ficam lado a lado com o mesmo peso, cada um com a placa de vidro.
 * Sem isso, o retrato do advogado principal (ou o bloco escuro, sem foto do
 * cliente) com o nome e a OAB, e ao lado o resto do texto, os fatos e o
 * botão (na equipe, fatos e botão ficam embaixo).
 */
export function Sobre({ id, dados }: Props) {
  const { rotulo } = marcaDaSecao(id, "Escritório");
  const { retrato } = conteudo.imagens;
  const equipe = equipeComRetratos();
  const tres = (equipe?.pessoas.length ?? 0) > 2;
  const [primeiro, ...resto] = dados.paragrafos;
  const outros = resto.length ? (
    <div className="grid gap-6 sm:grid-cols-2">
      {resto.map((p, i) => (
        <Reveal key={p.slice(0, 24)} atraso={i * 0.08}>
          <p className="text-mid">{p}</p>
        </Reveal>
      ))}
    </div>
  ) : null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="gutter relative overflow-hidden border-t border-line bg-canvas py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1680px]">
        <div className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:items-end">
          <div>
            <Rotulo>{dados.eyebrow ?? rotulo}</Rotulo>
            <h2 id={`${id}-titulo`} className="mf-titulo mt-6">
              <Palavras texto={dados.titulo} enfase={dados.enfase} />
            </h2>
          </div>
          <Reveal>
            <p className="max-w-[46ch] text-lead text-mid lg:justify-self-end">{primeiro}</p>
          </Reveal>
        </div>

        {equipe ? (
          <>
            <ul
              className={`mt-14 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:gap-10 ${tres ? "lg:grid-cols-3" : ""}`}
            >
              {equipe.pessoas.map((item, i) => (
                <li key={item.rotulo} className="relative">
                  <RevelaClip
                    className={`aspect-[4/5] w-full overflow-hidden bg-panel ${tres ? "" : "lg:aspect-[5/5]"}`}
                  >
                    <Figura
                      imagem={equipe.fotos[i]}
                      sizes={
                        tres
                          ? "(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                          : "(min-width: 640px) 46vw, 92vw"
                      }
                      className="object-[50%_16%]"
                    />
                  </RevelaClip>
                  <Placa
                    nome={item.rotulo}
                    linhas={[item.detalhe, [item.oab, item.atuacao].filter(Boolean).join(" · ")]}
                  />
                </li>
              ))}
            </ul>
            {outros ? <div className="mt-12 lg:ml-[33.333%]">{outros}</div> : null}
            <div className="mt-12 grid gap-10 lg:grid-cols-[2fr_auto] lg:items-end">
              <Fatos fatos={dados.fatos} />
              <Reveal>
                <Botao href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</Botao>
              </Reveal>
            </div>
          </>
        ) : (
          <div className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-[minmax(0,30rem)_1fr] lg:gap-16">
            <div className="relative">
              <RevelaClip className="aspect-[4/5] w-full overflow-hidden bg-panel">
                <Figura
                  imagem={retrato}
                  sizes="(min-width: 1024px) 30rem, 92vw"
                  className="object-[50%_18%]"
                />
              </RevelaClip>
              <Placa nome={conteudo.escritorio.advogado.nome} linhas={[OAB]} />
            </div>
            <div className="flex flex-col justify-end gap-12">
              {outros}
              <Fatos fatos={dados.fatos} />
              <Reveal>
                <Botao href={linkDoCta(dados.cta)}>{dados.cta.rotulo}</Botao>
              </Reveal>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
