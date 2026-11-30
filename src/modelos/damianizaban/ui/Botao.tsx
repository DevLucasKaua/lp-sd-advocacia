import type { ReactNode } from "react";
import { SetaDiagonal } from "@/ui/Icones";

type Variante = "primario" | "contorno";

type BotaoProps = {
  href: string;
  children: ReactNode;
  variante?: Variante;
  externo?: boolean;
  className?: string;
  icone?: ReactNode;
  /** Oculta a seta diagonal à direita. */
  semSeta?: boolean;
  id?: string;
  onClick?: () => void;
};

/**
 * Pílula em caixa alta condensada com efeito de carimbo: fundo e texto
 * invertem por completo no hover e no foco. Como accent é a tinta nos blocos
 * claros e o papel nos escuros, o mesmo botão serve aos dois fundos.
 */
const VARIANTES: Record<Variante, string> = {
  primario:
    "border-accent bg-accent text-on-accent hover:bg-transparent hover:text-hi focus-visible:bg-transparent focus-visible:text-hi",
  contorno:
    "border-hi/80 bg-transparent text-hi hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:bg-accent focus-visible:text-on-accent",
};

export function Botao({
  href,
  children,
  variante = "primario",
  externo = false,
  className = "",
  icone,
  semSeta = false,
  id,
  onClick,
}: BotaoProps) {
  const classes = [
    "group caps inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 py-3",
    "text-sm font-medium tracking-[0.05em] transition-colors duration-200 ease-out",
    VARIANTES[variante],
    className,
  ].join(" ");

  const conteudo = (
    <>
      {icone}
      <span>{children}</span>
      {semSeta ? null : (
        <SetaDiagonal className="size-4 transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
      )}
    </>
  );

  return (
    <a
      id={id}
      href={href}
      target={externo ? "_blank" : undefined}
      rel={externo ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className={classes}
    >
      {conteudo}
    </a>
  );
}
