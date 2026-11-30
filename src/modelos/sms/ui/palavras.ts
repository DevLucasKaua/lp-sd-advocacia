/** Quebra o texto em palavras e marca as que caem dentro do trecho em ênfase. */
export function palavrasDe(texto: string, enfase?: string) {
  const inicio = enfase ? texto.indexOf(enfase) : -1;
  const fim = inicio >= 0 && enfase ? inicio + enfase.length : -1;
  const saida: { p: string; enfase: boolean }[] = [];
  let pos = 0;
  for (const p of texto.split(" ")) {
    saida.push({ p, enfase: inicio >= 0 && pos >= inicio && pos < fim });
    pos += p.length + 1;
  }
  return saida;
}
