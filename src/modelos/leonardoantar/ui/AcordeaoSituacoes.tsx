"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Imagem } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";
import { useHidratado } from "./useHidratado";
import { movimentoReduzido } from "./useMovimentoReduzido";

type Painel = { titulo: string; rotulo: string; apoio: string; foto?: Imagem; posicao: string };

type Props = {
  paineis: readonly Painel[];
  /** h4 dentro de Frentes (o bloco é h3); h3 quando a seção é autônoma. */
  nivel: "h3" | "h4";
};

/** Hover só abre painel em desktop com ponteiro fino e sem reduced motion (M7). */
const HOVER = "(hover: hover) and (pointer: fine) and (min-width: 1024px)";

const doisDigitos = (n: number) => String(n).padStart(2, "0");

/**
 * Acordeão de situações: horizontal com rótulos verticais a partir de 768px
 * (M7), vertical abaixo (M8). Um botão por painel com roving tabindex e
 * setas; o conteúdo fechado fica inert só depois da hidratação, para que sem
 * JavaScript todos apareçam abertos (regra html:not(.js) do tokens.css).
 */
export function AcordeaoSituacoes({ paineis, nivel }: Props) {
  const [ativo, setAtivo] = useState(0);
  const hidratado = useHidratado();
  const botoes = useRef<(HTMLButtonElement | null)[]>([]);
  const Titulo = nivel;
  const n = paineis.length;

  const aoTeclar = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const destino =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (i + 1) % n
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (i - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : null;
    if (destino === null) return;
    e.preventDefault();
    setAtivo(destino);
    botoes.current[destino]?.focus();
  };

  const aoPassar = (i: number) => {
    if (window.matchMedia(HOVER).matches && !movimentoReduzido()) setAtivo(i);
  };

  return (
    <>
      <p className="la-sr">Use as setas para percorrer as situações.</p>
      <div
        className="la-acordeao"
        role="region"
        aria-label="Situações do dia a dia"
        data-la-reveal=""
        style={{ "--la-fechado": `${47 / Math.max(1, n - 1)}%` } as CSSProperties}
      >
        {paineis.map((painel, i) => {
          const aberto = i === ativo;
          const num = doisDigitos(i + 1);
          const idConteudo = `situacao-${i + 1}`;
          return (
            <div
              key={painel.titulo}
              className={`la-painel${aberto ? " is-ativo" : ""}`}
              onMouseEnter={() => aoPassar(i)}
            >
              {painel.foto ? (
                <div className="la-painel__foto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={srcDe(painel.foto)}
                    srcSet={srcSetDe(painel.foto)}
                    sizes="(min-width: 768px) 640px, 100vw"
                    alt=""
                    width={painel.foto.maior}
                    height={painel.foto.altura}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: painel.posicao }}
                  />
                </div>
              ) : null}
              <span className="la-painel__seta" aria-hidden>
                ←
              </span>
              <span className="la-painel__rotulo" aria-hidden>
                <span className="la-painel__rotulo-num">{num}</span>
                <span className="la-painel__rotulo-texto">{painel.rotulo}</span>
              </span>
              <div
                id={idConteudo}
                className="la-painel__conteudo"
                inert={hidratado && !aberto ? true : undefined}
                aria-hidden={hidratado && !aberto ? true : undefined}
              >
                <span className="la-numero" aria-hidden>
                  {num}
                </span>
                <Titulo className="la-painel__titulo">{painel.titulo}</Titulo>
                <p>{painel.apoio}</p>
              </div>
              <button
                ref={(el) => {
                  botoes.current[i] = el;
                }}
                type="button"
                className="la-painel__botao"
                aria-expanded={aberto}
                aria-controls={idConteudo}
                aria-label={`Situação ${num}: ${painel.titulo}`}
                tabIndex={aberto ? 0 : -1}
                onClick={() => setAtivo(i)}
                onFocus={() => setAtivo(i)}
                onKeyDown={(e) => aoTeclar(e, i)}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}
