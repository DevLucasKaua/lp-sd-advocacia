type Props = { className?: string };

/**
 * As três listras diagonais (a do meio mais grossa) como monograma do
 * cabeçalho, no lugar de um símbolo do cliente: a assinatura do modelo,
 * igual para todos. Estático e fora da árvore de acessibilidade.
 */
export function Monograma({ className = "" }: Props) {
  return (
    <svg aria-hidden viewBox="20 0 200 320" fill="none" className={className}>
      <path d="M40 300 L118 20" stroke="currentColor" strokeWidth="14" strokeLinecap="square" />
      <path d="M78 300 L156 20" stroke="currentColor" strokeWidth="30" strokeLinecap="square" />
      <path d="M116 300 L194 20" stroke="currentColor" strokeWidth="14" strokeLinecap="square" />
    </svg>
  );
}
