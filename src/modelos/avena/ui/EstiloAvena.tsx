import { cssDaPaleta } from "./paleta";

/**
 * As superfícies resolvidas no build (ui/paleta). `precedence` faz o React
 * içar o bloco para o <head>: a primeira pintura já sai nas cores da marca.
 */
export function EstiloAvena() {
  return (
    <style href="avena-paleta" precedence="high">
      {cssDaPaleta()}
    </style>
  );
}
