#!/usr/bin/env node
/**
 * Gera src/modelos/atual.ts apontando para o modelo do conteudo.json, para o
 * build só empacotar o layout usado (os outros não entram no bundle). Roda no
 * prebuild e no provar-template. O arquivo gerado fica versionado com "base"
 * no template e com o modelo do cliente no repo gerado.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const conteudo = JSON.parse(readFileSync(join(raiz, "conteudo.json"), "utf8"));
const catalogo = JSON.parse(readFileSync(join(raiz, "src", "modelos", "catalogo.json"), "utf8"));
const id = conteudo.modelo ?? "base";
// aposentado: fora da escolha da fábrica, mas LP antiga nele continua buildando
const aceitos = [...catalogo.modelos, ...(catalogo.aposentados ?? [])];
if (!aceitos.some((m) => m.id === id)) {
  console.error(`modelo "${id}" não está em src/modelos/catalogo.json`);
  process.exit(1);
}
if (!existsSync(join(raiz, "src", "modelos", id, "index.tsx"))) {
  console.error(`modelo "${id}" sem src/modelos/${id}/index.tsx`);
  process.exit(1);
}
const destino = join(raiz, "src", "modelos", "atual.ts");
const codigo = `// Gerado por scripts/selecionar-modelo.mjs a partir de conteudo.json; não editar.\nexport * from "./${id}";\nexport const MODELO_ATUAL = "${id}" as const;\n`;
if (!existsSync(destino) || readFileSync(destino, "utf8") !== codigo) {
  writeFileSync(destino, codigo);
  console.log(`modelo: ${id}`);
}
