/**
 * Gerador de curvas de nível por semente. Roda no build (server component):
 * o mesmo nome de escritório desenha sempre o mesmo relevo, e cada
 * escritório tem o seu. Nada disso vai para o bundle do cliente.
 *
 * Receita: um campo de altitude feito de poucas elevações gaussianas e um
 * ruído de baixa frequência, cortado em poucas cotas de espaçamento
 * irregular (marching squares), com os segmentos costurados em linhas
 * contínuas, simplificados e suavizados em curvas quadráticas. Uma das
 * cotas é escolhida como linha de destaque: a que mais corre dentro da
 * faixa pedida (no hero, atrás do título).
 */

/** Hash de texto em 32 bits (cyrb53 reduzido): a semente do relevo. */
function semente(texto: string): number {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < texto.length; i++) {
    const c = texto.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  return h1 >>> 0;
}

/** PRNG mulberry32: determinístico e suficiente para desenho. */
function aleatorio(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Ponto = [number, number];

export type OpcoesRelevo = {
  /** texto que vira semente (nome do escritório + um sufixo por uso) */
  semente: string;
  /** proporção largura/altura do desenho */
  proporcao?: number;
  /** quantas cotas desenhar */
  linhas?: number;
  /** quantas elevações compõem o campo */
  elevacoes?: number;
  /** faixa (fração 0..1 do desenho) onde a linha de destaque deve correr */
  faixaDestaque?: { x0: number; x1: number; y0: number; y1: number };
  /** resolução da malha no eixo maior */
  malha?: number;
};

export type Relevo = {
  largura: number;
  altura: number;
  /** um `d` de path por cota, da mais baixa para a mais alta */
  cotas: string[];
  /** índice da cota de destaque */
  destaque: number;
};

const LARGURA = 1000;

/** Campo de altitude amostrado numa malha (colunas x linhas). */
function campo(
  rnd: () => number,
  colunas: number,
  linhas: number,
  proporcao: number,
  elevacoes: number,
) {
  const picos = Array.from({ length: elevacoes }, (_, i) => ({
    x: -0.1 + rnd() * 1.2,
    y: -0.1 + rnd() * 1.2,
    // uma elevação dominante e as outras menores, algumas viram baixadas
    a: (i === 0 ? 1.4 : 0.5 + rnd() * 0.7) * (i > 1 && rnd() < 0.35 ? -1 : 1),
    sx: 0.18 + rnd() * 0.32,
    sy: 0.16 + rnd() * 0.3,
    r: rnd() * Math.PI,
  }));
  // ruído de baixa frequência por senos com fase aleatória (barato e liso)
  const ondas = Array.from({ length: 4 }, () => ({
    fx: 1.5 + rnd() * 3,
    fy: 1.5 + rnd() * 3,
    f: rnd() * Math.PI * 2,
    a: 0.05 + rnd() * 0.07,
  }));
  const inclina = { x: (rnd() - 0.5) * 0.6, y: (rnd() - 0.5) * 0.6 };
  const v = new Float64Array((colunas + 1) * (linhas + 1));
  for (let j = 0; j <= linhas; j++) {
    for (let i = 0; i <= colunas; i++) {
      const x = i / colunas;
      // y em unidades da largura, para as elevações não esticarem
      const y = j / linhas;
      let h = inclina.x * x + inclina.y * y;
      for (const p of picos) {
        const dx = x - p.x;
        const dy = (y - p.y) / proporcao;
        const c = Math.cos(p.r);
        const s = Math.sin(p.r);
        const u = (dx * c + dy * s) / p.sx;
        const w = (-dx * s + dy * c) / p.sy;
        h += p.a * Math.exp(-(u * u + w * w) / 2);
      }
      for (const o of ondas) h += o.a * Math.sin(o.fx * x * 6.283 + o.fy * y * 3.1 + o.f);
      v[j * (colunas + 1) + i] = h;
    }
  }
  return v;
}

/**
 * Marching squares de uma cota: devolve as linhas já costuradas, em
 * coordenadas da malha. A chave de cada ponto é a aresta onde ele cai, então
 * células vizinhas se encontram no mesmo ponto sem tolerância numérica.
 */
function isolinha(v: Float64Array, colunas: number, linhas: number, nivel: number): Ponto[][] {
  const at = (i: number, j: number) => v[j * (colunas + 1) + i];
  const pontos = new Map<string, Ponto>();
  const vizinhos = new Map<string, string[]>();
  const ponto = (chave: string, p: () => Ponto) => {
    if (!pontos.has(chave)) pontos.set(chave, p());
    return chave;
  };
  const ligar = (a: string, b: string) => {
    (vizinhos.get(a) ?? vizinhos.set(a, []).get(a)!).push(b);
    (vizinhos.get(b) ?? vizinhos.set(b, []).get(b)!).push(a);
  };
  const t = (a: number, b: number) => (nivel - a) / (b - a);

  for (let j = 0; j < linhas; j++) {
    for (let i = 0; i < colunas; i++) {
      const a = at(i, j);
      const b = at(i + 1, j);
      const c = at(i + 1, j + 1);
      const d = at(i, j + 1);
      const caso =
        (a > nivel ? 8 : 0) | (b > nivel ? 4 : 0) | (c > nivel ? 2 : 0) | (d > nivel ? 1 : 0);
      if (caso === 0 || caso === 15) continue;
      const topo = () => ponto(`h${i},${j}`, () => [i + t(a, b), j]);
      const dir = () => ponto(`v${i + 1},${j}`, () => [i + 1, j + t(b, c)]);
      const base = () => ponto(`h${i},${j + 1}`, () => [i + t(d, c), j + 1]);
      const esq = () => ponto(`v${i},${j}`, () => [i, j + t(a, d)]);
      switch (caso) {
        case 1:
        case 14:
          ligar(esq(), base());
          break;
        case 2:
        case 13:
          ligar(base(), dir());
          break;
        case 3:
        case 12:
          ligar(esq(), dir());
          break;
        case 4:
        case 11:
          ligar(topo(), dir());
          break;
        case 6:
        case 9:
          ligar(topo(), base());
          break;
        case 7:
        case 8:
          ligar(esq(), topo());
          break;
        case 5:
          ligar(esq(), topo());
          ligar(base(), dir());
          break;
        case 10:
          ligar(topo(), dir());
          ligar(esq(), base());
          break;
      }
    }
  }

  // costura: começa pelas pontas abertas (grau 1), depois os anéis fechados
  const visitado = new Set<string>();
  const caminhos: Ponto[][] = [];
  const andar = (inicio: string) => {
    const linha: Ponto[] = [pontos.get(inicio)!];
    visitado.add(inicio);
    let atual = inicio;
    for (;;) {
      const prox = (vizinhos.get(atual) ?? []).find((n) => !visitado.has(n));
      if (!prox) break;
      visitado.add(prox);
      linha.push(pontos.get(prox)!);
      atual = prox;
    }
    // anel: fecha no começo
    if ((vizinhos.get(atual) ?? []).includes(inicio) && linha.length > 2)
      linha.push(pontos.get(inicio)!);
    return linha;
  };
  for (const [k, n] of vizinhos) if (n.length === 1 && !visitado.has(k)) caminhos.push(andar(k));
  for (const k of vizinhos.keys()) if (!visitado.has(k)) caminhos.push(andar(k));
  return caminhos;
}

/** Tira pontos a menos de `d` do anterior (a curva quadrática disfarça). */
function simplificar(linha: Ponto[], d: number): Ponto[] {
  if (linha.length < 3) return linha;
  const fora: Ponto[] = [linha[0]];
  for (let k = 1; k < linha.length - 1; k++) {
    const [px, py] = fora[fora.length - 1];
    if (Math.hypot(linha[k][0] - px, linha[k][1] - py) >= d) fora.push(linha[k]);
  }
  fora.push(linha[linha.length - 1]);
  return fora;
}

const r1 = (n: number) => Math.round(n);

/** Pontos ligados por quadráticas que passam pelos pontos médios: curva lisa e curta. */
function caminho(linha: Ponto[]): string {
  if (linha.length < 2) return "";
  const fechado =
    linha.length > 3 &&
    linha[0][0] === linha[linha.length - 1][0] &&
    linha[0][1] === linha[linha.length - 1][1];
  const p = (q: Ponto) => `${r1(q[0])} ${r1(q[1])}`;
  const meio = (a: Ponto, b: Ponto): Ponto => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (linha.length === 2) return `M${p(linha[0])}L${p(linha[1])}`;
  if (fechado) {
    const pts = linha.slice(0, -1);
    let d = `M${p(meio(pts[pts.length - 1], pts[0]))}`;
    for (let k = 0; k < pts.length; k++)
      d += `Q${p(pts[k])} ${p(meio(pts[k], pts[(k + 1) % pts.length]))}`;
    return `${d}Z`;
  }
  let d = `M${p(linha[0])}`;
  for (let k = 1; k < linha.length - 1; k++)
    d += `Q${p(linha[k])} ${p(meio(linha[k], linha[k + 1]))}`;
  return `${d}L${p(linha[linha.length - 1])}`;
}

/** Comprimento de uma linha dentro de um retângulo (para escolher o destaque). */
function comprimentoNaFaixa(
  linha: Ponto[],
  f: { x0: number; x1: number; y0: number; y1: number },
  w: number,
  h: number,
) {
  let soma = 0;
  for (let k = 1; k < linha.length; k++) {
    const [ax, ay] = linha[k - 1];
    const [bx, by] = linha[k];
    const mx = (ax + bx) / 2 / w;
    const my = (ay + by) / 2 / h;
    if (mx >= f.x0 && mx <= f.x1 && my >= f.y0 && my <= f.y1) soma += Math.hypot(bx - ax, by - ay);
  }
  return soma;
}

/** Quantil de um vetor (cópia ordenada). */
function quantil(v: Float64Array, q: number) {
  const o = Array.from(v).sort((a, b) => a - b);
  return o[Math.min(o.length - 1, Math.max(0, Math.floor(q * (o.length - 1))))];
}

/**
 * Desenha o relevo. Coordenadas no viewBox `0 0 1000 <1000/proporção>`.
 * Determinístico: mesma semente, mesmo desenho, build após build.
 */
export function gerarRelevo({
  semente: texto,
  proporcao = 16 / 10,
  linhas = 9,
  elevacoes = 5,
  faixaDestaque = { x0: 0, x1: 0.6, y0: 0.3, y1: 0.7 },
  malha = 56,
}: OpcoesRelevo): Relevo {
  const rnd = aleatorio(semente(texto));
  const colunas = malha;
  const fileiras = Math.max(8, Math.round(malha / proporcao));
  const v = campo(rnd, colunas, fileiras, proporcao, elevacoes);

  // cotas entre os quantis 12% e 92%, com intervalos irregulares (0,55 a 1,45)
  const baixo = quantil(v, 0.12);
  const alto = quantil(v, 0.92);
  const passos = Array.from({ length: linhas }, () => 0.55 + rnd() * 0.9);
  const total = passos.reduce((s, x) => s + x, 0);
  let acc = 0;
  const niveis = passos.map((p) => {
    acc += p;
    return baixo + ((alto - baixo) * (acc - p / 2)) / total;
  });

  const altura = LARGURA / proporcao;
  const ex = LARGURA / colunas;
  const ey = altura / fileiras;
  let melhor = { i: 0, l: -1 };
  const cotas = niveis.map((nivel, i) => {
    const pedacos = isolinha(v, colunas, fileiras, nivel)
      .map((linha) => linha.map(([x, y]) => [x * ex, y * ey] as Ponto))
      // fiapos (ilhas minúsculas) poluem: fora
      .filter((linha) => linha.length > 4);
    const l = pedacos.reduce(
      (s, linha) => s + comprimentoNaFaixa(linha, faixaDestaque, LARGURA, altura),
      0,
    );
    // o destaque não é a primeira nem a última cota (bordas do relevo)
    if (i > 0 && i < niveis.length - 1 && l > melhor.l) melhor = { i, l };
    return pedacos.map((linha) => caminho(simplificar(linha, ex * 1.5))).join("");
  });

  return { largura: LARGURA, altura: Math.round(altura), cotas, destaque: melhor.i };
}

/**
 * Anéis de curva de nível em volta de um círculo central (o retrato do
 * sobre): um morro só, com ondulação leve, cortado em cotas que caem entre
 * os raios `r0` e `r1` (frações do lado). Os anéis não se cruzam porque a
 * ondulação é pequena perto da inclinação do morro.
 */
export function gerarAneis(texto: string, quantos = 5, r0 = 0.36, r1 = 0.49): Relevo {
  const rnd = aleatorio(semente(texto));
  const n = 44;
  const ondas = Array.from({ length: 2 }, () => ({
    fx: 1 + rnd() * 1.6,
    fy: 1 + rnd() * 1.6,
    f: rnd() * Math.PI * 2,
    a: 0.007 + rnd() * 0.008,
  }));
  const v = new Float64Array((n + 1) * (n + 1));
  for (let j = 0; j <= n; j++)
    for (let i = 0; i <= n; i++) {
      const x = i / n - 0.5;
      const y = j / n - 0.5;
      // cone suave: a altura cai com o raio, quase linear na faixa dos anéis
      let h = 1 - Math.hypot(x * 1.04, y);
      for (const o of ondas) h += o.a * Math.sin(o.fx * x * 6.283 + o.fy * y * 6.283 + o.f);
      v[j * (n + 1) + i] = h;
    }
  // raios do primeiro (r0) ao último (r1), com intervalos irregulares
  const passos = Array.from({ length: quantos - 1 }, () => 0.6 + rnd() * 0.8);
  const total = passos.reduce((s, x) => s + x, 0);
  const raios = [r0];
  for (const p of passos) raios.push(raios[raios.length - 1] + ((r1 - r0) * p) / total);
  const niveis = raios.map((r) => 1 - r);
  const e = LARGURA / n;
  const cotas = niveis.map((nivel) =>
    isolinha(v, n, n, nivel)
      .map((linha) => linha.map(([x, y]) => [x * e, y * e] as Ponto))
      .filter((linha) => linha.length > 4)
      .map((linha) => caminho(simplificar(linha, e * 1.3)))
      .join(""),
  );
  return { largura: LARGURA, altura: LARGURA, cotas, destaque: Math.min(1, quantos - 1) };
}

/**
 * Curva livre de um lado a outro (rio do mapa do contato, trilha do
 * método): poucos pontos de controle com desvio aleatório, suavizados.
 */
export function gerarTraco(
  texto: string,
  de: Ponto,
  ate: Ponto,
  desvio: number,
  pontos = 6,
): string {
  const rnd = aleatorio(semente(texto));
  const linha: Ponto[] = [de];
  const dx = ate[0] - de[0];
  const dy = ate[1] - de[1];
  const comp = Math.hypot(dx, dy) || 1;
  const nx = -dy / comp;
  const ny = dx / comp;
  for (let k = 1; k < pontos; k++) {
    const t = k / pontos;
    const o = (rnd() - 0.5) * 2 * desvio;
    linha.push([de[0] + dx * t + nx * o, de[1] + dy * t + ny * o]);
  }
  linha.push(ate);
  return caminho(linha);
}
