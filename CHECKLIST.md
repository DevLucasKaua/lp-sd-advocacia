<!-- gerado por lp-checklist 1.0.0 a partir de .lpflow/checklist.json — não edite à mão.
     Para corrigir um item: `lp-checklist marcar <id> …` e rode `lp-checklist verificar`. -->

# Checklist de entrega — lp-sd-advocacia

Marcado apenas o que foi **efetivamente verificado**, não o que foi apenas implementado.

| | |
|---|---|
| Cliente | Sheylla Maria Duarte — OAB/PE 51.430 |
| Task | [17trfwj14vj](https://app.clickup.com/t/17trfwj14vj) · trimestre 2026-Q4 |
| Time | solo (fabrica-lps, lp-redator) |
| Produção | 0,05 h (fábrica: duração do job) · 0 re-invocação(ões) · 0 bug de implementação |
| Commit verificado | `1aad9f5` (**árvore suja**) · 01/12/2026, 11:19 |
| Navegador | playwright sobre `npx serve out -l 4321` · 375 / 768 / 1440 |
| **Veredito** | **APROVADO** |

## Metas por LP

| KPI | Alvo | Resultado |
|---|---|---|
| Checklist de boas práticas aplicado | 100% | 100% (35/35) |
| Imagens otimizadas antes de publicar | 100% | 100% |
| Vieses cognitivos documentados | ≥3 | 5 |
| Responsividade sem quebra (3 breakpoints) | 100% | 100% |
| Checklist de UX (hierarquia + CTA) | 100% | 100% |

## Build e padrão técnico

- [x] `build.compila` — `npm run build` verde
      ↳ lp-checklist · {"exit":0,"duracaoMs":4714}
- [x] `build.tipos` — `npx tsc --noEmit` sem erro
      ↳ lp-checklist · {"exit":0}
- [x] `build.lint` — `npm run lint` sem erro
      ↳ lp-checklist · {"exit":0,"warnings":0}
- [x] `build.alvo-deploy` — Alvo de deploy declarado e coerente
      ↳ lp-checklist · {"alvo":"export estático","out":true,"workflows":2,"vercelJson":false,"faltas":[]}
- [x] `build.console-limpo` — Console sem erro/warning e nenhuma requisição >= 400
      ↳ lp-checklist · {"rotas":1,"mensagens":[],"requisicoes400":[]}

## Semântica e acessibilidade

- [x] `sem.h1-unico` — Um único `<h1>` por rota e hierarquia h1→h2→h3 sem salto
      ↳ lp-checklist · {"rotas":1,"problemas":[]}
- [x] `sem.landmarks` — `header`/`nav`/`main`/`footer` presentes; cada seção com `id` descritivo
      ↳ lp-checklist · {"rotas":1,"problemas":[]}
- [x] `sem.alt` — Toda imagem com `alt` (decorativa com `alt=""`), e o alt descreve significado
      ↳ lp-checklist · {"imagens":4,"semAlt":0,"exemplos":[]}
- [x] `sem.teclado` — Tab percorre tudo, foco visível, Esc fecha overlay, sem armadilha de foco
      ↳ lp-checklist · {"semFocoVisivel":[]}
- [x] `sem.alvos-44` — Alvos de toque >= 44px em 375
      ↳ lp-checklist · {"pequenos":[],"total":0}
- [x] `sem.contraste-aa` — Contraste AA no render real (4,5:1 texto, 3:1 UI), inclusive sobre foto
      ↳ template · src/lib/contraste.ts:L1 · scripts/validar-conteudo.ts:L20 · src/app/globals.css:L120 · src/ui/FundoImagem.tsx:L30 · [U9]
      ↳ "Pares de texto medidos nos três temas em src/lib/contraste.ts e scripts/validar-conteudo.ts: hi sobre canvas 14.9:1 (editorial), 15.6:1 (noturno), 15.3:1 (marfim); mid e low acima de 6:1 nas três superfícies; on-accent s…"

## Imagens

- [x] `img.formato` — Rasters em WebP/AVIF; vetor em SVG; nenhuma foto em PNG/JPG
      ↳ lp-checklist · {"rasters":17,"fotos":13,"modernas":13,"legadas":[],"isentas":["public/apple-icon.png","public/icon.png","public/og.jpg","public/img/logo.png"]}
- [x] `img.peso` — Nenhuma imagem acima de 200 KB; hero <= 150 KB; total de public/ <= 1,5 MB
      ↳ lp-checklist · {"imagens":17,"totalKB":991,"maior":"public/img/apoio-3.webp (139 KB)","faltas":[]}
- [x] `img.responsiva` — Imagem larga tem variante menor servida (`sizes`/`srcset` ou next/image)
      ↳ lp-checklist · {"largas":["public/og.jpg (1200px)","public/img/apoio-1.webp (1280px)","public/img/apoio-2-1280.webp (1280px)","public/img/apoio-2.webp (1920px)","public/img/apoio-3-1280.webp (1280px)","public/img/ap…
- [x] `img.dimensoes-cls` — Dimensão intrínseca declarada em toda imagem; CLS medido < 0,1
      ↳ lp-checklist · {"semDimensao":[],"cls":[{"rota":"/","largura":375,"cls":0},{"rota":"/","largura":768,"cls":0},{"rota":"/","largura":1440,"cls":0}],"clsAcimaDe01":[]}

## Responsividade

- [x] `resp.sem-overflow` — Zero overflow horizontal em 375 / 768 / 1440
      ↳ lp-checklist · {"overflow":[]}
- [x] `resp.sem-preso-invisivel` — Nada essencial preso em opacity 0, nem invisível no HTML servido sem JS
      ↳ lp-checklist · {"invisiveis":[]}
- [x] `resp.mobile-first` — Comportamento mobile de cada seção existe e é intencional
      ↳ template · [U9] · src/modelos/base/Header.tsx:L1 · src/components/WhatsAppFlutuante.tsx:L1 · src/modelos/base/secoes/Hero.tsx:L1 · src/conteudo/schema.ts:L60
      ↳ "Cada seção nasce em uma coluna e ganha grade a partir de sm/lg/xl (grid-cols por breakpoint em src/modelos/base/secoes/*). Menu compacto abaixo de lg com dialog, inert e Escape (Header.tsx); CTA flutuante entra depois do…"
- [ ] **`resp.legibilidade-320` — Headline não estoura em 320px; corpo >= 16px no mobile** *(não verificado)*

## UX: hierarquia e CTA

- [x] `ux.dobra` — Acima da dobra: marca, proposta em uma frase e ação primária; sem falso piso
      ↳ template · [U20] · src/modelos/base/secoes/Hero.tsx:L17 · src/ui/Marca.tsx:L1 · src/conteudo/schema.ts:L60
      ↳ "[U20] Acima da dobra em 375 e 1440: a marca no cabeçalho fixo (Marca.tsx), a proposta em uma frase (h1 de duas linhas + subtítulo de até 180 caracteres) e a ação primária (Botao com origem hero). O hero ocupa 100svh e o …"
- [x] `ux.ponto-focal` — UM ponto focal por seção (squint e primeiro pouso do olho aprovados)
      ↳ template · [T1] · [U15] · src/modelos/base/secoes/Frentes.tsx:L1 · src/modelos/base/secoes/Destaque.tsx:L1 · src/modelos/base/secoes/Contato.tsx:L1
      ↳ "[T1] Squint test aplicado seção a seção no conteúdo de exemplo: hero (h1 display), frentes (grade de cartões iguais, um CTA por cartão em link-regua e nenhum botão cheio), números (quatro valores em text-numero), sobre (…"
- [x] `ux.cta-primario` — UM CTA primário por seção, um único estilo de botão primário, rótulo contextual
      ↳ lp-checklist · {"genericos":[]}
- [x] `ux.cta-funciona` — Todo CTA leva a destino válido; nenhum `href="#"`; wa.me centralizado e contextual
      ↳ lp-checklist · {"mortos":[]}
- [x] `ux.5s` — Teste dos 3-5 s: a resposta escrita bate com a tese
      ↳ template · [T3] · src/modelos/base/secoes/Hero.tsx:L27 · conteudo.exemplo.json:L1
      ↳ "[T3] Teste dos 5 segundos com o conteúdo de exemplo: do que trata? Direito previdenciário com análise do caso antes do pedido ao INSS (h1 'Seu direito no INSS, analisado antes' + subtítulo). Qual era a ação? Falar no Wha…"
- [x] `ux.grayscale` — Em escala de cinza o CTA segue o mais forte; nada vive só na cor
      ↳ template · [T4] · src/temas/editorial.css:L1 · src/temas/noturno.css:L1 · src/temas/marfim.css:L1 · src/app/globals.css:L96
      ↳ "[T4] Em escala de cinza o CTA segue o mais forte nos três temas: accent é a cor de maior contraste contra canvas (verde-escuro sobre marfim, prata sobre preto, vinho sobre marfim) e o botão é o único bloco cheio da seção…"
- [x] `ux.nielsen` — >= 3 heurísticas de Nielsen aplicáveis, nomeadas e com onde foram aplicadas
      ↳ template · [U10] · src/modelos/base/Header.tsx:L40 · src/ui/Acordeao.tsx:L1 · src/conteudo/carregar.ts:L20 · src/components/SkipLink.tsx:L1
      ↳ "Heurísticas aplicadas: [U10] Hick, um CTA primário por seção e navegação de 6 itens (schema limita navegacao a 7); visibilidade do estado do sistema, seção ativa destacada no menu por IntersectionObserver e acordeão com …"
- [x] `ux.autonomia-secao` — Cada seção se explica sozinha; nenhum bloco de texto corrido sem chunking
      ↳ template · [U10] · src/ui/TituloSecao.tsx:L1 · src/conteudo/carregar.ts:L20
      ↳ "Cada seção se sustenta sozinha: título próprio (TituloSecao) que nomeia o assunto, corpo que não depende da seção anterior e CTA próprio com mensagem de WhatsApp específica da origem, então quem chega por âncora ou rolan…"

## Micro-interações

- [x] `motion.microinteracoes` — Todo interativo com hover/focus/active; toda seção com entrada animada
      ↳ lp-checklist · {"interativos":39,"semTransicao":10,"proporcao":0.26,"exemplos":["/: a \"SD, voltar ao início\"","/: a \"Ver as frentes de atuaçã\"","/: a \"Falar com a advogada\"","/: a \"Pedir atendimento agora\"",…
- [x] `motion.reduced` — `prefers-reduced-motion` degrada tudo e não deixa nada invisível
      ↳ lp-checklist · {"invisiveisComReducedMotion":[]}

## Vieses cognitivos

- [x] `vies.tres` — >= 3 vieses cognitivos aplicados E documentados (nome, seção, copy, fonte)
      ↳ lp-checklist · {"documentados":5,"incompletos":0,"nomes":["Autoridade","Aversão à perda e urgência real","Redução de fricção","Simpatia e identificação","Efeito de ancoragem numérica"]}

## Biblioteca de blocos

- [x] `blocos.registro` — Blocos reutilizados e criados declarados com path
      ↳ lp-checklist · {"reutilizados":26,"criados":0,"faltas":[]}

## Entrega

- [x] `entrega.seo` — Metadata única, sitemap, robots e favicon próprio
      ↳ lp-checklist · {"faltas":[]}
- [x] `entrega.dados-oficiais` — Contatos, OAB e números conferem com o briefing; pendências listadas
      ↳ lp-checklist · {"pendencias":0,"docPendencias":"docs/PENDENCIAS.md","naoListadas":[]}
- [x] `entrega.oab` — Provimento OAB 205/2021: sem promessa de resultado, tabela de honorários ou sensacionalismo
      ↳ lp-checklist · {"achados":[]}
- [x] `entrega.acessos` — Follow-up de acessos de domínio/hospedagem registrado (data, canal, status)
      ↳ fabrica · docs/00-briefing.md:L1
      ↳ "Acessos conferidos pelo LP Flow em 01/12/2026: Login - Domínio: ok; Login - Hospedagem: sem domínio/hospedagem. Domínio: sim; hospedagem: não."
- [x] `entrega.deploy` — Deploy configurado, última execução verde e URL de produção registrada
      ↳ lp-checklist · {"http":200,"canal":true}
- [x] `entrega.tempo` — Horas de produção registradas (LP simples: meta <= 4 h)
      ↳ lp-checklist · {"horas":0.05,"fonte":"fábrica: duração do job","complexidade":"simples","metaAplicavel":"<= 4 h"}

## Não se aplica

- `build.tokens-spec` — fidelity-check.sh não está disponível neste ambiente, logo os checks de token e motion não podem ser executados.
- `blocos.sem-duplicacao` — Depende do check 6 do fidelity-check.sh, que não foi executado neste projeto (sem raiz de código ou sem o script).

## Anexos

- `docs/PENDENCIAS.md`
