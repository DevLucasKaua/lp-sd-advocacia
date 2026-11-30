/**
 * Link de pular para o conteúdo. Vive fora da tela por transform e desliza
 * para dentro ao receber foco, mantendo os 44px de alvo o tempo todo.
 */
export function SkipLink() {
  return (
    <a
      id="pular"
      href="#conteudo"
      className="micro fixed top-3 left-3 z-100 inline-flex min-h-11 -translate-y-[calc(100%+1rem)] items-center rounded-cartao bg-accent px-5 text-on-accent transition-transform duration-300 ease-dvsy focus:translate-y-0"
    >
      Pular para o conteúdo
    </a>
  );
}
