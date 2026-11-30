/**
 * Valida um conteudo.json contra o schema e confere o contraste da paleta do
 * cliente. Sai 0 se válido, 1 com a lista de problemas.
 *
 * Uso: npx tsx scripts/validar-conteudo.ts [arquivo.json]
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { Conteudo } from "../src/conteudo/schema";
import { contraste } from "../src/lib/contraste";

const arquivo = resolve(process.cwd(), process.argv[2] ?? "conteudo.json");
const bruto = JSON.parse(readFileSync(arquivo, "utf8"));
const resultado = Conteudo.safeParse(bruto);
const erros: string[] = [];

if (!resultado.success) {
  for (const issue of resultado.error.issues)
    erros.push(`${issue.path.join(".")}: ${issue.message}`);
} else {
  const { tema } = resultado.data;
  const base: Record<typeof tema.id, [string, string]> = {
    editorial: ["#f4f0e8", "#1b1a17"],
    noturno: ["#070707", "#e6e6e6"],
    marfim: ["#f7f5f0", "#17171a"],
  };
  const [canvasTema, hiTema] = base[tema.id];
  const canvas = tema.paleta?.canvas ?? canvasTema;
  const hi = tema.paleta?.hi ?? hiTema;
  if (contraste(canvas, hi) < 4.5)
    erros.push(
      `tema.paleta: hi sobre canvas em ${contraste(canvas, hi).toFixed(2)}:1, abaixo de 4.5:1`,
    );
  if (tema.paleta?.accent && contraste(tema.paleta.accent, canvas) < 3)
    erros.push(
      `tema.paleta: accent sobre canvas em ${contraste(tema.paleta.accent, canvas).toFixed(2)}:1, abaixo de 3:1`,
    );
  if (tema.paleta?.escura && contraste(tema.paleta.escura, "#b8bcc5") < 4.5)
    erros.push(
      `tema.paleta: escura com texto claro (#b8bcc5) em ${contraste(tema.paleta.escura, "#b8bcc5").toFixed(2)}:1, abaixo de 4.5:1`,
    );
  if (tema.paleta?.apoio && contraste(tema.paleta.apoio, canvas) < 4.5)
    erros.push(
      `tema.paleta: apoio sobre canvas em ${contraste(tema.paleta.apoio, canvas).toFixed(2)}:1, abaixo de 4.5:1 (vai em texto)`,
    );
}

if (erros.length) {
  console.error(`conteúdo inválido (${arquivo}):\n  ${erros.join("\n  ")}`);
  process.exit(1);
}
console.log(
  `conteúdo válido: ${resultado.data!.secoes.length} seções, tema ${resultado.data!.tema.id}`,
);
