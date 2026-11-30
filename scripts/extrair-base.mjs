#!/usr/bin/env node
/**
 * Lê .lpflow/checklist.json depois de uma prova aprovada e grava
 * .lpflow/checklist.base.json: só os itens atestados, os blocos e o nome do
 * template. É o arquivo que `lp-checklist init --base` usa nos repos gerados.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const raiz = resolve(import.meta.dirname, "..");
const doc = JSON.parse(readFileSync(resolve(raiz, ".lpflow/checklist.json"), "utf8"));
const versao = JSON.parse(readFileSync(resolve(raiz, "package.json"), "utf8")).version;

const base = {
  specVersion: doc.specVersion,
  geradoPor: `lp-template@${versao} (scripts/extrair-base.mjs)`,
  geradoEm: new Date().toISOString(),
  conceito: { template: `lp-template@${versao}` },
  blocos: doc.blocos,
  itens: doc.itens.filter((i) => i.metodo === "atestado" && i.status && i.status !== "pendente"),
};

writeFileSync(resolve(raiz, ".lpflow/checklist.base.json"), JSON.stringify(base, null, 2) + "\n");
console.log(
  `.lpflow/checklist.base.json: ${base.itens.length} itens atestados, ${base.blocos.reutilizados.length} blocos`,
);
