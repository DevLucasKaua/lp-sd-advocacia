"use client";

import { useEffect, useRef } from "react";
import type { Imagem } from "@/conteudo/schema";
import { Figura } from "@/ui/Figura";

/** Quanto o cartão sob o ponteiro cresce em relação ao vizinho. */
const EXPANSAO = 0.95;
/** Raio, em px, dentro do qual o ímã age. */
const INFLUENCIA = 340;
/** Fração da distância que cada quadro percorre até o alvo. */
const SUAVIZACAO = 0.18;

type Props = {
  imagens: readonly Imagem[];
  className?: string;
};

/**
 * Cartões de foto que se abrem conforme a proximidade do ponteiro: o mais
 * perto ganha largura e o outro cede na mesma medida, porque a largura sai de
 * `flex-grow` e os dois sempre somam a largura da coluna.
 *
 * O laço escreve direto no DOM (60 quadros por segundo não passam por estado
 * do React) e para sozinho quando tudo chega ao alvo. Sem ponteiro fino
 * (toque) ou com movimento reduzido o efeito nem liga: os cartões ficam do
 * mesmo tamanho, que é um estado válido. Com uma foto só, é uma moldura.
 */
export function FotosMagneticas({ imagens, className = "" }: Props) {
  const moldura = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = moldura.current;
    if (!container || imagens.length < 2) return;
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const cartoes = Array.from(container.children) as HTMLElement[];
    const alvos = cartoes.map(() => 0);
    const atuais = cartoes.map(() => 0);
    let quadro = 0;

    const escrever = () => {
      cartoes.forEach((cartao, i) => {
        cartao.style.flexGrow = String(1 + EXPANSAO * atuais[i]);
        cartao.style.setProperty("--foco", atuais[i].toFixed(3));
      });
    };

    const passo = () => {
      let movendo = false;
      for (let i = 0; i < atuais.length; i += 1) {
        const distancia = alvos[i] - atuais[i];
        if (Math.abs(distancia) > 0.001) {
          atuais[i] += distancia * SUAVIZACAO;
          movendo = true;
        } else {
          atuais[i] = alvos[i];
        }
      }
      escrever();
      quadro = movendo ? requestAnimationFrame(passo) : 0;
    };

    const iniciar = () => {
      if (!quadro) quadro = requestAnimationFrame(passo);
    };

    const aoMover = (evento: PointerEvent) => {
      if (evento.pointerType === "touch") return;
      const caixa = container.getBoundingClientRect();
      const x = evento.clientX - caixa.left;
      const total = cartoes.length;
      const espaco = Number.parseFloat(getComputedStyle(container).columnGap) || 0;
      const largura = (caixa.width - espaco * (total - 1)) / total;
      cartoes.forEach((_, i) => {
        const centro = i * (largura + espaco) + largura / 2;
        const f = Math.max(0, 1 - Math.abs(x - centro) / INFLUENCIA);
        alvos[i] = f * f * (3 - 2 * f);
      });
      iniciar();
    };

    const aoSair = () => {
      alvos.fill(0);
      iniciar();
    };

    container.addEventListener("pointermove", aoMover, { passive: true });
    container.addEventListener("pointerleave", aoSair, { passive: true });
    return () => {
      cancelAnimationFrame(quadro);
      container.removeEventListener("pointermove", aoMover);
      container.removeEventListener("pointerleave", aoSair);
    };
  }, [imagens.length]);

  return (
    <div ref={moldura} className={`flex gap-3 ${className}`}>
      {imagens.map((imagem) => (
        <div key={imagem.base} className="nd-foto-magnetica">
          <Figura
            imagem={imagem}
            sizes="(min-width: 1024px) 320px, 50vw"
            className="absolute inset-0 object-top"
          />
        </div>
      ))}
    </div>
  );
}
