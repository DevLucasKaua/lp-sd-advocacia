import { cssDosLotes } from "./lotes";

/**
 * As cores dos lotes resolvidas no build (ui/lotes). `precedence` faz o
 * React içar o bloco para o <head>: a primeira pintura já sai com as cores
 * da marca, sem trocar de cor depois.
 */
export function EstiloLotes() {
  return (
    <style href="chao-lotes" precedence="high">
      {cssDosLotes()}
    </style>
  );
}
