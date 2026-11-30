import type { ReactNode } from "react";

type LinkCapsProps = {
  href: string;
  children: ReactNode;
  ativo?: boolean;
  className?: string;
  onClick?: () => void;
};

/**
 * Link de navegação em caixa alta com sublinhado de 1px que cresce do centro
 * no hover (e fica aceso na seção ativa). Cabeçalho e rodapé usam o mesmo.
 */
export function LinkCaps({
  href,
  children,
  ativo = false,
  className = "",
  onClick,
}: LinkCapsProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-current={ativo ? "true" : undefined}
      className={`micro relative inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap transition-opacity duration-200 ease-out after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-center after:scale-x-0 after:bg-current after:transition-transform after:duration-200 after:ease-out hover:opacity-80 hover:after:scale-x-100 aria-[current=true]:after:scale-x-100 ${className}`}
    >
      {children}
    </a>
  );
}
