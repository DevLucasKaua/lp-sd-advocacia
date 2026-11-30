import type { CSSProperties, ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variante?: "primario" | "ghost";
  /** Abre em nova aba (WhatsApp, Instagram). */
  externo?: boolean;
  /** Seta "→" depois do rótulo, decorativa. */
  seta?: boolean;
  icone?: ReactNode;
  ariaLabel?: string;
  className?: string;
  reveal?: boolean;
  style?: CSSProperties;
};

/** Pílula de 54px: primária no acento da marca ou ghost com borda fina. */
export function Botao({
  href,
  children,
  variante = "primario",
  externo = false,
  seta = false,
  icone,
  ariaLabel,
  className = "",
  reveal = false,
  style,
}: Props) {
  return (
    <a
      href={href}
      className={`la-botao la-botao--${variante} ${className}`}
      aria-label={
        ariaLabel ??
        (externo && typeof children === "string" ? `${children} (abre em nova aba)` : undefined)
      }
      style={style}
      data-la-reveal={reveal ? "" : undefined}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {icone}
      <span>{children}</span>
      {seta ? (
        <span aria-hidden className="la-botao__seta">
          →
        </span>
      ) : null}
    </a>
  );
}
