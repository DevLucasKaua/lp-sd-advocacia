import type { ReactNode } from "react";

type DuotoneProps = {
  /** A imagem (Figura ou FundoImagem), que preenche a moldura. */
  children: ReactNode;
  className?: string;
  /** Opacidade da camada de cor, de 0 a 1. */
  intensidade?: number;
  /** "degrade": suave para a tinta, em diagonal. "plano": só a tinta suave. */
  camada?: "degrade" | "plano";
};

/**
 * Moldura que aplica o tratamento duotone a qualquer foto: dessatura, levanta
 * as sombras até a tinta profunda (o preto de estúdio deixa de ser preto) e
 * mistura a paleta por cima em blend "color". Nenhuma foto do cliente aparece
 * crua na página. Server component: só CSS.
 */
export function Duotone({
  children,
  className = "",
  intensidade = 0.5,
  camada = "degrade",
}: DuotoneProps) {
  return (
    <div className={`relative isolate overflow-hidden ${className}`}>
      <div className="absolute inset-0 brightness-[0.97] contrast-[1.08] grayscale">{children}</div>
      <div
        aria-hidden
        className="absolute inset-0 mix-blend-lighten"
        style={{ backgroundColor: "var(--cor-marca-escura)" }}
      />
      <div
        aria-hidden
        className="absolute inset-0 mix-blend-color"
        style={{
          background:
            camada === "degrade"
              ? "linear-gradient(160deg, var(--cor-marca-suave) 0%, var(--cor-marca) 100%)"
              : "var(--cor-marca-suave)",
          opacity: intensidade,
        }}
      />
    </div>
  );
}
