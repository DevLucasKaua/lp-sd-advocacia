/**
 * O contrato entre a fábrica e a página: tudo que muda por cliente cabe em
 * `conteudo.json`, validado por este schema no build e no CI. A IA escreve
 * este arquivo; nunca escreve componente. Os refinements de baixo existem para
 * o lp-checklist passar na fonte, e não ser corrigido depois do fato.
 */
import { z } from "zod";
import catalogo from "@/modelos/catalogo.json";

/* Modelos aceitos no conteudo.json: os do catálogo (que a fábrica escolhe) e
   os aposentados (fora da escolha, mas com a pasta mantida para as LPs que já
   os usam continuarem validando depois de atualizar o template). */
const MODELOS = [...catalogo.modelos, ...(catalogo.aposentados ?? [])].map((m) => m.id) as [
  string,
  ...string[],
];

/* ─────────────────────────── regras de copy ─────────────────────────── */

/** Rótulos de botão que o lp-checklist reprova em `ux.cta-primario`. */
const ROTULOS_GENERICOS =
  /^(saiba mais|clique aqui|leia mais|veja mais|continuar|enviar|ver mais)$/i;

/** Léxico vedado pelo Provimento 205/2021 da OAB, o mesmo que `entrega.oab` mede. */
const LEXICO_OAB = [
  /garant(ia|imos|e) de (resultado|êxito|sucesso|vitória)/i,
  /honor[áa]rios? a partir de/i,
  /\b(o|a) (melhor|maior) (advogad[oa]|escrit[óo]rio)\b/i,
  /100% de (êxito|sucesso|vitória)/i,
  /resultado garantido/i,
];

const TRAVESSAO = /[—–]/;

const texto = (max: number, min = 1) =>
  z
    .string()
    .trim()
    .min(min)
    .max(max)
    .refine((s) => !TRAVESSAO.test(s), "sem travessão: use dois-pontos ou frase nova")
    .refine(
      (s) => !LEXICO_OAB.some((re) => re.test(s)),
      "expressão vedada pelo Provimento 205 da OAB",
    );

const rotuloBotao = texto(40).refine(
  (s) => !ROTULOS_GENERICOS.test(s),
  "rótulo genérico: diga o que acontece ao clicar",
);

/** Identificador de âncora: minúsculas, dígitos e hífen. Toda seção tem um. */
const idSecao = z.string().regex(/^[a-z][a-z0-9-]{1,40}$/, "id em minúsculas, com hífens");

/* ─────────────────────────── blocos comuns ─────────────────────────── */

export const Imagem = z.object({
  /** Caminho sem extensão, sob /img. O arquivo sem sufixo é a maior largura. */
  base: z.string().regex(/^\/img\/[a-z0-9/_-]+$/),
  larguras: z.array(z.number().int().positive()).min(1),
  maior: z.number().int().positive(),
  altura: z.number().int().positive(),
  alt: z.string().max(200),
});
export type Imagem = z.infer<typeof Imagem>;

export const Cta = z.object({
  rotulo: rotuloBotao,
  /** Chave em `whatsapp.porOrigem`; ausente ou desconhecida cai em `padrao`. */
  origem: z.string().optional(),
});
export type Cta = z.infer<typeof Cta>;

/* Campos opcionais de layout: modelos que não os usam ignoram. */

/** Rótulo curto + valor (+ legenda), para as fileiras de fatos sob hairline. */
export const Fato = z.object({
  rotulo: texto(30).optional(),
  // 60 e não 40: "Direito do Trabalho, do lado do empregado" tem 41
  valor: texto(60),
  legenda: texto(60).optional(),
  /** valor vira link: e-mail, Instagram ou WhatsApp do contato. */
  link: z.enum(["email", "instagram", "whatsapp"]).optional(),
});
export type Fato = z.infer<typeof Fato>;

const fatos = z.array(Fato).min(2).max(3).optional();
/** Rótulo em caixa alta acima do título. */
const eyebrow = texto(40).optional();
/** Trecho do título destacado (itálico na cor de ênfase); tem de estar contido no título. */
const enfase = texto(60).optional();
/** Parágrafo curto ao lado do título da seção. */
const introducao = texto(220).optional();

const CampoFormulario = z.object({
  rotulo: texto(30),
  /** opcional: sem ele o campo nasce vazio, só com o rótulo */
  placeholder: texto(80).optional(),
  erro: texto(120),
});

/* ────────────────────────────── seções ────────────────────────────── */

const base = { id: idSecao };

export const SecaoHero = z.object({
  ...base,
  tipo: z.literal("hero"),
  dados: z.object({
    /** Até três linhas; o display é caixa alta. Linhas acima de ~26 caracteres podem quebrar no celular (o tamanho tem piso). */
    tituloLinhaUm: texto(40),
    tituloLinhaDois: texto(40).optional(),
    tituloLinhaTres: texto(40).optional(),
    eyebrow,
    enfase,
    subtitulo: texto(180),
    /** Segundo parágrafo do subtítulo (ex.: um para empresários, outro para pessoas); só o manifesto mostra. */
    subtituloDois: texto(140).optional(),
    cta: Cta,
    /** Botão secundário que rola até outra seção (não abre WhatsApp). */
    ctaSecundario: z.object({ rotulo: rotuloBotao, secao: idSecao }).optional(),
    fatos,
    /** Texto de praça no topo do hero, no lugar de "cidade/UF" do endereço (ex.: "Pernambuco e todo o Brasil"); modelos que não mostram praça ignoram. */
    praca: texto(40).optional(),
    /** Dois caminhos de igual destaque no lugar do CTA único (ex.: "Alguém foi preso" e "Sou empresário"), cada um com a sua mensagem de WhatsApp; hoje só o modelo manifesto mostra, os outros usam `cta`. */
    caminhos: z
      .array(z.object({ rotulo: texto(40), apoio: texto(90).optional(), cta: Cta }))
      .min(2)
      .max(3)
      .optional(),
    /** true: `imagens.hero` ocupa o fundo inteiro do hero (paisagem com a pessoa de um lado), nos modelos que suportam; sem ele, o modelo usa o enquadramento padrão. */
    fotoInteira: z.boolean().optional(),
  }),
});

export const SecaoFrentes = z.object({
  ...base,
  tipo: z.literal("frentes"),
  dados: z.object({
    titulo: texto(70),
    eyebrow,
    enfase,
    introducao,
    itens: z
      .array(
        z.object({
          rotulo: texto(40),
          descricao: texto(220),
          cta: Cta,
          /** rótulo curto em caixa alta no topo do cartão */
          etiqueta: texto(30).optional(),
        }),
      )
      .min(3)
      .max(6),
  }),
});

export const SecaoNumeros = z.object({
  ...base,
  tipo: z.literal("numeros"),
  dados: z.object({
    titulo: texto(70),
    itens: z
      .array(
        z.object({
          rotulo: texto(40),
          valor: z.string().regex(/^\d{1,6}$/, "só dígitos; o sufixo vai em `sufixo`"),
          sufixo: z.string().max(4).optional(),
          /** false para o que não faz sentido contar de zero (ano de fundação, OAB). */
          animar: z.boolean().default(true),
        }),
      )
      .min(3)
      .max(4),
  }),
});

export const SecaoSobre = z.object({
  ...base,
  tipo: z.literal("sobre"),
  dados: z.object({
    titulo: texto(70),
    paragrafos: z.array(texto(420)).min(1).max(3),
    cta: Cta,
    eyebrow,
    enfase,
    fatos,
  }),
});

export const SecaoCredenciais = z.object({
  ...base,
  tipo: z.literal("credenciais"),
  dados: z.object({
    titulo: texto(70),
    itens: z
      .array(
        z.object({
          rotulo: texto(60),
          detalhe: texto(160).optional(),
          /** Credencial que é uma pessoa da equipe (modelo pbv): a OAB dela e a área em que atua; os outros modelos ignoram. */
          oab: texto(30).optional(),
          atuacao: texto(60).optional(),
        }),
      )
      .min(2)
      .max(8),
  }),
});

export const SecaoDiferenciais = z.object({
  ...base,
  tipo: z.literal("diferenciais"),
  dados: z.object({
    titulo: texto(70),
    eyebrow,
    enfase,
    introducao,
    itens: z
      .array(z.object({ rotulo: texto(48), descricao: texto(220), cta: Cta }))
      .min(2)
      .max(4),
  }),
});

export const SecaoParaQuem = z.object({
  ...base,
  tipo: z.literal("paraQuem"),
  dados: z.object({
    titulo: texto(70),
    situacoes: z
      .array(
        z.object({
          titulo: texto(60),
          apoio: texto(160),
          /** versão curta do título, para rótulos verticais */
          rotulo: texto(24).optional(),
        }),
      )
      .min(3)
      .max(6),
    cta: Cta,
    eyebrow,
    introducao,
    /** frase depois da lista, antes do botão */
    fechamento: texto(220).optional(),
  }),
});

export const SecaoMetodo = z.object({
  ...base,
  tipo: z.literal("metodo"),
  dados: z.object({
    titulo: texto(70),
    etapas: z
      .array(z.object({ titulo: texto(40), descricao: texto(200) }))
      .min(3)
      .max(5),
    cta: Cta,
    eyebrow,
    enfase,
    introducao,
    /** lista do que separar antes da primeira conversa */
    documentos: z.object({ titulo: texto(70), itens: z.array(texto(40)).min(3).max(8) }).optional(),
  }),
});

export const SecaoDepoimentos = z.object({
  ...base,
  tipo: z.literal("depoimentos"),
  dados: z.object({
    titulo: texto(70),
    /** Sem nota e sem total: o Provimento 205 trata avaliação como mercantilização. */
    itens: z
      .array(z.object({ texto: texto(360), autor: texto(60), contexto: texto(60).optional() }))
      .min(2)
      .max(8),
  }),
});

export const SecaoDestaque = z.object({
  ...base,
  tipo: z.literal("destaque"),
  dados: z.object({
    frase: texto(120),
    apoio: texto(220).optional(),
    cta: Cta,
    enfase,
    /** caixa com rótulo e valor ao lado do botão */
    chamada: z.object({ kicker: texto(40), valor: texto(30) }).optional(),
    fatos,
  }),
});

export const SecaoFaq = z.object({
  ...base,
  tipo: z.literal("faq"),
  dados: z.object({
    titulo: texto(70),
    cta: Cta,
    eyebrow,
    perguntas: z
      .array(z.object({ pergunta: texto(120), resposta: texto(600) }))
      .min(4)
      .max(8),
  }),
});

export const SecaoUnidades = z.object({
  ...base,
  tipo: z.literal("unidades"),
  dados: z.object({
    titulo: texto(70),
    apoio: texto(220).optional(),
    unidades: z
      .array(
        z.object({
          cidade: texto(60),
          uf: z.string().length(2),
          endereco: texto(160),
          consultaMapa: texto(160),
        }),
      )
      .min(1)
      .max(8),
  }),
});

export const SecaoContato = z.object({
  ...base,
  tipo: z.literal("contato"),
  dados: z.object({
    titulo: texto(70),
    apoio: texto(220),
    cta: Cta,
    eyebrow,
    enfase,
    fatos,
    /** Formulário que monta a mensagem e abre o WhatsApp; nada vai a servidor. */
    formulario: z
      .object({
        titulo: texto(60),
        /** linha sob o título do formulário; sem ela, não aparece */
        nota: texto(80).optional(),
        nome: CampoFormulario,
        telefone: CampoFormulario,
        mensagem: CampoFormulario,
        botao: rotuloBotao,
        aviso: texto(200),
        sucesso: texto(120),
        falha: texto(160),
        resumoErro: texto(120),
        /** chave em `whatsapp.porOrigem` com {nome}, {telefone} e {mensagem} */
        origem: z.string(),
      })
      .optional(),
  }),
});

export const Secao = z.discriminatedUnion("tipo", [
  SecaoHero,
  SecaoFrentes,
  SecaoNumeros,
  SecaoSobre,
  SecaoCredenciais,
  SecaoDiferenciais,
  SecaoParaQuem,
  SecaoMetodo,
  SecaoDepoimentos,
  SecaoDestaque,
  SecaoFaq,
  SecaoUnidades,
  SecaoContato,
]);
export type Secao = z.infer<typeof Secao>;
export type TipoSecao = Secao["tipo"];
export type DadosDe<T extends TipoSecao> = Extract<Secao, { tipo: T }>["dados"];

/* ──────────────────────────── documento ──────────────────────────── */

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, "cor em hex de 6 dígitos");

const ConteudoBase = z.object({
  versao: z.literal(1),
  site: z.object({
    /** Sem barra no fim. Alimenta canonical, sitemap, OpenGraph e JSON-LD. */
    url: z
      .string()
      .url()
      .refine((u) => !u.endsWith("/"), "sem barra no fim"),
    slug: z.string().regex(/^lp-[a-z0-9-]+$/),
  }),
  escritorio: z.object({
    nome: texto(80),
    nomeCurto: texto(40),
    advogado: z.object({
      nome: texto(80),
      /** "Advogado" ou "Advogada": vai no JSON-LD e no rodapé. */
      tratamento: z.enum(["Advogado", "Advogada"]),
      /** `uf` só falta por decisão explícita do admin (task com OAB sem UF); a página mostra o número e a pendência fica no repo. */
      oab: z.object({
        numero: z.string().regex(/^[\d.]{3,10}$/),
        uf: z.string().length(2).optional(),
      }),
      tempoExperiencia: texto(40).optional(),
    }),
    /** Áreas para `knowsAbout` do JSON-LD e para as palavras-chave. */
    areas: z.array(texto(60)).min(1).max(8),
  }),
  contato: z.object({
    whatsappE164: z.string().regex(/^\+55\d{10,11}$/),
    telefoneExibicao: texto(24),
    email: z.string().email().optional(),
    instagramUsuario: z
      .string()
      .regex(/^@[\w.]{2,40}$/)
      .optional(),
    /** Perfil do LinkedIn (URL completa); os modelos que mostram redes sociais o usam. */
    linkedinUrl: z
      .string()
      .url()
      .regex(/^https:\/\/(www\.)?linkedin\.com\//, "URL do LinkedIn")
      .optional(),
    endereco: z
      .object({
        logradouro: texto(120),
        bairro: texto(60).optional(),
        cidade: texto(60),
        uf: z.string().length(2),
        cep: z
          .string()
          .regex(/^\d{5}-?\d{3}$/)
          .optional(),
      })
      .optional(),
    atendimentoOnline: z.boolean().default(true),
  }),
  seo: z.object({
    titulo: texto(70),
    descricao: texto(160, 50),
    palavrasChave: z.array(texto(40)).min(3).max(12),
  }),
  /** Layout completo (cabeçalho, seções, rodapé, tokens): src/modelos/<id>. O catálogo diz o perfil de cada um. */
  modelo: z.enum(MODELOS).default("base"),
  tema: z.object({
    id: z.enum(["editorial", "noturno", "marfim"]),
    /** Só o que a paleta do cliente pode sobrescrever. Contraste é validado em scripts/validar-conteudo.mjs. */
    paleta: z
      .object({
        accent: hex.optional(),
        canvas: hex.optional(),
        hi: hex.optional(),
        /** Cor secundária da marca (rótulos, números, ícones); os modelos que não a usam ignoram. Texto sobre canvas: ≥ 4.5:1. */
        apoio: hex.optional(),
        /** Faixa escura da marca (bandas, blocos de tinta, hero escuro) nos modelos que a declaram em `paletaMarca` do catálogo; texto claro em cima: ≥ 4.5:1 com #b8bcc5. */
        escura: hex.optional(),
      })
      .optional(),
    /**
     * Botões de WhatsApp no verde do WhatsApp (#25d366, texto escuro, 9:1) em
     * vez da cor da marca. Só os modelos com `opcoes: ["whatsappVerde"]` no
     * catálogo obedecem (hoje: sms); os outros ignoram. Ausente ou false: cor
     * da marca.
     */
    whatsappVerde: z.boolean().optional(),
  }),
  whatsapp: z.object({
    padrao: texto(200),
    porOrigem: z.record(z.string(), texto(200)),
  }),
  imagens: z.object({
    hero: Imagem,
    retrato: Imagem,
    /** Retrato sem fundo (webp com transparência), para modelos com a pessoa recortada no hero; sem ele o modelo usa o retrato. */
    recorte: Imagem.optional(),
    logo: z
      .object({
        src: z.string(),
        largura: z.number().int(),
        altura: z.number().int(),
        /** luminância média do desenho: logo escura some em rodapé escuro */
        tom: z.enum(["claro", "escuro"]).optional(),
        /** cores dominantes do desenho (identidade do cliente), mais forte primeiro */
        cores: z
          .array(z.string().regex(/^#[0-9a-f]{6}$/i))
          .max(4)
          .optional(),
        /** Versões recoloridas (logo de um tom só, com fundo transparente): a clara para fundo escuro, a escura para fundo claro. Gerado por scripts/imagens.mjs; sem elas, a logo ganha placa. */
        variantes: z.object({ clara: z.string(), escura: z.string() }).optional(),
      })
      .optional(),
    /** O retrato é foto real do cliente (true) ou acervo (false). Foto real nunca leva duotone nem cinza; sem o campo, vale o alt (o acervo começa com "Imagem de acervo"). */
    retratoReal: z.boolean().optional(),
    /** até 6: modelos com foto por card pedem uma por card, sem repetir */
    apoio: z.array(Imagem).max(6).default([]),
  }),
  navegacao: z
    .array(z.object({ rotulo: texto(20), secao: idSecao }))
    .min(3)
    .max(7),
  secoes: z.array(Secao).min(6).max(13),
  rodape: z.object({
    descricao: texto(220),
    avisoOab: texto(400),
    /** linhas da coluna de atendimento */
    atendimento: z.array(texto(60)).max(4).optional(),
    privacidade: texto(400).optional(),
    credito: z
      .object({ texto: texto(40), nome: texto(40), url: z.string().url().optional() })
      .optional(),
  }),
  /** Duas linhas do botão flutuante de WhatsApp, nos modelos que o expandem. */
  chamadaFlutuante: z.object({ titulo: texto(40), apoio: texto(30) }).optional(),
  /** Copy da página 404; sem ela, a 404 usa o texto padrão do template. */
  pagina404: z
    .object({
      eyebrow: texto(40),
      titulo: texto(70),
      enfase: texto(60).optional(),
      texto: texto(220),
      botaoInicio: rotuloBotao,
      cta: Cta,
    })
    .optional(),
  /** Vieses cognitivos aplicados, exigidos por `vies.tres` do checklist. */
  vieses: z
    .array(z.object({ nome: texto(60), onde: texto(80), copy: texto(200), fonte: texto(120) }))
    .min(3),
  /** Vai para docs/PENDENCIAS.md; `entrega.dados-oficiais` cruza com os TODOs.
   *  Nota interna, não copy publicada: pode citar a expressão vedada que
   *  explica a pendência ("honorários no êxito: vedado pelo Provimento 205"),
   *  então fica fora do léxico da OAB (um job reprovou por isso). */
  pendencias: z
    .array(
      z.object({
        campo: z.string().trim().min(1).max(60),
        motivo: z.string().trim().min(1).max(300),
      }),
    )
    .default([]),
});

export const Conteudo = ConteudoBase.superRefine((c, ctx) => {
  const ids = c.secoes.map((s) => s.id);
  if (new Set(ids).size !== ids.length)
    ctx.addIssue({ code: "custom", message: "ids de seção repetidos", path: ["secoes"] });
  if (c.secoes[0]?.tipo !== "hero")
    ctx.addIssue({
      code: "custom",
      message: "a primeira seção precisa ser o hero",
      path: ["secoes", 0],
    });
  if (c.secoes.filter((s) => s.tipo === "hero").length !== 1)
    ctx.addIssue({ code: "custom", message: "exatamente um hero", path: ["secoes"] });
  if (c.secoes.filter((s) => s.tipo === "faq").length > 1)
    ctx.addIssue({ code: "custom", message: "no máximo um faq", path: ["secoes"] });
  for (const item of c.navegacao) {
    if (!ids.includes(item.secao))
      ctx.addIssue({
        code: "custom",
        message: `navegação aponta para seção inexistente: ${item.secao}`,
        path: ["navegacao"],
      });
  }
  // o trecho em ênfase precisa existir no título, senão some sem aviso
  c.secoes.forEach((s, i) => {
    if (s.tipo === "hero" && s.dados.ctaSecundario && !ids.includes(s.dados.ctaSecundario.secao))
      ctx.addIssue({
        code: "custom",
        message: `ctaSecundario aponta para seção inexistente: ${s.dados.ctaSecundario.secao}`,
        path: ["secoes", i, "dados", "ctaSecundario"],
      });
    const d = s.dados as { enfase?: string };
    if (!d.enfase) return;
    const titulo =
      s.tipo === "hero"
        ? [s.dados.tituloLinhaUm, s.dados.tituloLinhaDois, s.dados.tituloLinhaTres]
            .filter(Boolean)
            .join(" ")
        : s.tipo === "destaque"
          ? s.dados.frase
          : "titulo" in s.dados
            ? s.dados.titulo
            : "";
    if (!titulo.includes(d.enfase))
      ctx.addIssue({
        code: "custom",
        message: `enfase "${d.enfase}" não está no título da seção`,
        path: ["secoes", i, "dados", "enfase"],
      });
  });
  if (c.pagina404 && !c.pagina404.titulo.includes(c.pagina404.enfase ?? ""))
    ctx.addIssue({
      code: "custom",
      message: "pagina404.enfase não está no título",
      path: ["pagina404", "enfase"],
    });
  const origens = Object.keys(c.whatsapp.porOrigem);
  const citadas = new Set<string>();
  for (const s of c.secoes)
    JSON.stringify(s, (k, v) =>
      k === "origem" && typeof v === "string" ? (citadas.add(v), v) : v,
    );
  if (c.pagina404?.cta.origem) citadas.add(c.pagina404.cta.origem);
  for (const o of citadas)
    if (!origens.includes(o))
      ctx.addIssue({
        code: "custom",
        message: `origem de WhatsApp sem mensagem: ${o}`,
        path: ["whatsapp", "porOrigem"],
      });
});

export type Conteudo = z.infer<typeof Conteudo>;

/**
 * O que a IA escreve. Tudo que é dado oficial (site, escritório, contato,
 * imagens) o worker preenche a partir da task, e a IA não toca. O texto
 * alternativo das fotos é a única coisa de imagem que ela descreve.
 */
export const Redacao = ConteudoBase.pick({
  seo: true,
  modelo: true,
  tema: true,
  whatsapp: true,
  navegacao: true,
  secoes: true,
  rodape: true,
  chamadaFlutuante: true,
  pagina404: true,
  vieses: true,
  pendencias: true,
}).extend({
  /** Vai para o JSON-LD e para o rodapé; a IA deduz do nome e do texto do briefing. */
  tratamento: z.enum(["Advogado", "Advogada"]),
  /** Áreas para `knowsAbout` e palavras-chave. */
  areas: z.array(texto(60)).min(1).max(8),
  altHero: z.string().max(200),
  altRetrato: z.string().max(200),
});
export type Redacao = z.infer<typeof Redacao>;
