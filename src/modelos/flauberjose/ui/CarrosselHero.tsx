"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { Imagem } from "@/conteudo/schema";
import { srcDe, srcSetDe } from "@/lib/imagens";

type Props = {
  /** A primeira é o LCP e vai no HTML estático; as demais entram após a hidratação. */
  imagens: readonly Imagem[];
};

const INTERVALO_MS = 5600;
const TRANSICAO = "opacity 1.2s cubic-bezier(0.22, 1, 0.36, 1)";

const assinarNada = () => () => {};

/**
 * Fundo do hero em crossfade. A primeira foto sai no HTML estático com
 * prioridade alta; as outras só entram no DOM depois da hidratação, para não
 * disputar banda com o LCP. Sob prefers-reduced-motion fica só a primeira.
 */
export function CarrosselHero({ imagens }: Props) {
  const menosMovimento = useReducedMotion();
  const [indice, setIndice] = useState(0);
  const hidratado = useSyncExternalStore(
    assinarNada,
    () => true,
    () => false,
  );

  const alternar = hidratado && !menosMovimento && imagens.length > 1;

  useEffect(() => {
    if (!alternar) return;
    const id = setInterval(() => setIndice((atual) => (atual + 1) % imagens.length), INTERVALO_MS);
    return () => clearInterval(id);
  }, [alternar, imagens.length]);

  const visiveis = alternar ? imagens : imagens.slice(0, 1);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {visiveis.map((imagem, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={imagem.base}
          src={srcDe(imagem)}
          srcSet={srcSetDe(imagem)}
          sizes="100vw"
          alt={imagem.alt}
          width={imagem.maior}
          height={imagem.altura}
          decoding="async"
          loading={i === 0 ? "eager" : "lazy"}
          fetchPriority={i === 0 ? "high" : "low"}
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            opacity: i === indice ? 1 : 0,
            transition: alternar ? TRANSICAO : undefined,
          }}
        />
      ))}
    </div>
  );
}
