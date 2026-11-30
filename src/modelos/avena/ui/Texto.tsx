import { Fragment, type ReactNode } from "react";

/**
 * Quebra o texto em palavras, cada uma dentro de uma máscara, para a entrada
 * de baixo para cima do CSS do modelo. `inicio` continua a contagem do
 * atraso quando o título tem mais de uma linha. O trecho `enfase` sai em
 * itálico (a ênfase do título).
 */
export function Palavras({
  texto,
  inicio = 0,
  enfase,
}: {
  texto: string;
  inicio?: number;
  enfase?: string;
}) {
  const palavras = texto.split(/\s+/).filter(Boolean);
  const daEnfase = new Set<number>();
  if (enfase && texto.includes(enfase)) {
    const antes = texto.slice(0, texto.indexOf(enfase)).split(/\s+/).filter(Boolean).length;
    const qtd = enfase.split(/\s+/).filter(Boolean).length;
    for (let i = antes; i < antes + qtd; i++) daEnfase.add(i);
  }
  return (
    <>
      {palavras.map((p, i) => (
        // dois spans por palavra (máscara e texto), e não três: os títulos
        // somam centenas de palavras e cada nó pesa no estilo e no layout
        <Fragment key={`${p}-${i}`}>
          <span className="mascara">
            <span
              style={{ "--i": inicio + i } as React.CSSProperties}
              className={daEnfase.has(i) ? "italic" : undefined}
            >
              {p}
            </span>
          </span>
          {i < palavras.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

/** Acento manuscrito "// …", sempre decorativo ou repetindo texto visível. Quebra
 * linha se precisar (o eyebrow tem até 40 caracteres e não cabe numa linha em 320 px). */
export function Rubrica({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`script text-[1.85rem] text-balance text-hi/90 sm:text-[2.2rem] ${className}`}>
      <span aria-hidden>{"// "}</span>
      {children}
    </p>
  );
}

/** Rótulo pequeno em caixa alta, com o "//" das artes. */
export function Etiqueta({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`micro flex items-center gap-2 text-low ${className}`}>
      <span aria-hidden className="text-accent">
        {"//"}
      </span>
      {children}
    </p>
  );
}
