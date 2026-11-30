import { SetaDiagonal } from "@/ui/Icones";

type Tom = "papel" | "tinta";

type LinkAcentoProps = {
  href: string;
  children: string;
  tom?: Tom;
  externo?: boolean;
  className?: string;
};

const CORES: Record<Tom, string> = {
  papel: "text-(--color-acento-texto)",
  /* Sobre a tinta o vermelho não lê: o link vai em papel. */
  tinta: "text-(--color-tinta-hi)",
};

/** Mini CTA de texto com seta e sublinhado que cresce da esquerda no hover. */
export function LinkAcento({
  href,
  children,
  tom = "papel",
  externo = true,
  className = "",
}: LinkAcentoProps) {
  return (
    <a
      href={href}
      target={externo ? "_blank" : undefined}
      rel={externo ? "noopener noreferrer" : undefined}
      className={`group link-regua inline-flex min-h-11 items-center gap-2 self-start text-small font-semibold transition-colors duration-300 ease-dvsy ${CORES[tom]} ${className}`}
      style={{ "--regua-offset": "0.5rem" } as React.CSSProperties}
    >
      <span>{children}</span>
      <SetaDiagonal className="size-4 shrink-0 transition-transform duration-300 ease-dvsy group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
