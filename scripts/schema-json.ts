/**
 * Imprime o JSON Schema de um dos contratos, derivado do zod: é o que o worker
 * passa ao `claude -p --json-schema` para a saída estruturada. Uma verdade só.
 *
 * Uso: npx tsx scripts/schema-json.ts redacao|conteudo
 */
import { z } from "zod";
import { Conteudo, Redacao } from "../src/conteudo/schema";

const qual = process.argv[2] ?? "redacao";
const alvo = qual === "conteudo" ? Conteudo : Redacao;
process.stdout.write(
  JSON.stringify(z.toJSONSchema(alvo, { unrepresentable: "any" }), null, 2) + "\n",
);
