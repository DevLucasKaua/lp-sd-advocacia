import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exporta HTML/CSS/JS estáticos para `out/`: o destino é hospedagem
  // compartilhada (Hostinger) sem Node, e o lp-checklist mede a partir de out/.
  output: "export",

  // O otimizador sob demanda não roda em export estático. O peso de cada
  // imagem é garantido por scripts/imagens.mjs antes do build.
  images: {
    unoptimized: true,
  },

  // Rotas viram pastas com index.html, evitando 404 em servidor estático.
  trailingSlash: true,

  // O bloco que o Next escreve sozinho em AGENTS.md fica de fora: a fonte de
  // verdade deste projeto é o CLAUDE.md versionado.
  agentRules: false,
};

export default nextConfig;
