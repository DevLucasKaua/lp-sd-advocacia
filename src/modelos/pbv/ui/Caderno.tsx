import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

const ESPIRAL = Array.from({ length: 14 });

/**
 * A folha de caderno do slide 4: argolas da espiral no topo, clipe de bronze
 * no canto e a borda de baixo rasgada (máscara em .pb-papel).
 */
export function Caderno({ children, className = "" }: Props) {
  return (
    <div className={`relative pt-5 ${className}`}>
      <div aria-hidden className="absolute inset-x-[6%] top-0 z-10 flex justify-between">
        {ESPIRAL.map((_, i) => (
          <span key={i} className="flex flex-col items-center">
            <span className="h-6 w-[3px] rounded-full bg-[var(--pb-espiral)]" />
            <span className="-mt-1 size-3.5 rounded-full bg-[var(--pb-espiral)]" />
          </span>
        ))}
      </div>
      <svg
        aria-hidden
        viewBox="0 0 40 110"
        className="absolute -top-2 right-[4%] z-20 h-24 w-9 sm:h-28 sm:w-10"
        fill="none"
      >
        <path
          d="M14 30V14a8 8 0 0 1 16 0v74a12 12 0 0 1-24 0V24"
          stroke="var(--pb-bronze)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M14 30v52a4 4 0 0 0 8 0V30"
          stroke="var(--pb-bronze)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>
      <div className="pb-papel relative px-6 pt-14 pb-16 sm:px-12 sm:pt-16 sm:pb-20">
        {children}
      </div>
    </div>
  );
}
