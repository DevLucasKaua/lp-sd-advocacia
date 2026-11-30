# lp-template

Template das landing pages de advogados da E3. É deste repositório (marcado como *template repository* no GitHub) que cada `lp-<cliente>` nasce, gerado pela Fábrica de LPs do LP Flow.

A página inteira sai de um único arquivo: `conteudo.json`. Os componentes, os temas e a infraestrutura de deploy são fixos; o que muda por cliente é o conteúdo, as imagens em `public/img/` e o tema escolhido.

## Rodar

```bash
npm install
npm run validar      # valida conteudo.json contra o schema
npm run dev
npm run build        # gera out/ (export estático)
```

## Provar o template

```bash
node scripts/provar-template.mjs   # exemplo → imagens → build → lp-checklist 39/39
node scripts/provar-template.mjs --modelo consultivo --tema noturno \
  --paleta accent=#c9a45c,apoio=#c9a45c,escura=#4a1520
```

- `--modelo`, `--tema`: o par do catálogo; `--paleta` simula a cor da marca que a fábrica grava em `tema.paleta`.
- `--porta <n>` (ou `LP_PROVAR_PORTA`): porta do servidor das verificações de navegador. Sem ela, a prova reserva uma porta livre do sistema, e não a 4321 padrão do `lp-checklist`, para que provas em paralelo (outra worktree, outro agente) não meçam a página uma da outra.
- A prova roda no próprio diretório (troca `conteudo.json` e `public/`): duas provas em paralelo precisam de worktrees diferentes.

## Demo pública de um modelo

```bash
node scripts/demo.mjs --modelo consultivo --tema marfim --imagens <pasta> \
  --conteudo docs/exemplos/consultivo.json
```

Publica `lp-template-<modelo>` (sem `--modelo`, `lp-template-<tema>`) na Vercel e devolve `conteudo.json`, `public/` e o ícone ao estado do git.

- `--imagens <pasta>`: originais `hero`, `apoio-1..3`, `retrato` e `logo` (jpg, png, webp ou svg); sem pasta, placeholders.
- `--conteudo <json>`: base do conteúdo no lugar de `conteudo.exemplo.json` (os exemplos por modelo ficam em `docs/exemplos/`). `modelo`, `tema` e `site` são sempre os da demo.
- `--scope <time>` (ou `LP_VERCEL_SCOPE`): time da Vercel, padrão `devlucaskauas-projects`.
- `--global-config <pasta>` (ou `VERCEL_GLOBAL_CONFIG`): pasta de config do CLI com o login dessa conta; padrão `~/.vercel-devlucaskaua` quando existe. Vale para todas as chamadas do `vercel` e para a API: o script desconecta o projeto do GitHub (senão cada push na main redeploya o template por cima da demo) e fixa o Node em 24.x com o token dessa mesma pasta.
- `--sem-deploy`: só gera e builda, e deixa os arquivos para inspeção.

## Estrutura

```
conteudo.json            fonte única de conteúdo do cliente
conteudo.exemplo.json    conteúdo de exemplo usado pela prova e pelo CI
src/conteudo/            schema (zod) e carregador
src/secoes/              uma seção por arquivo, alimentada por props
src/components/          Header, Footer, JsonLd, SkipLink, WhatsAppFlutuante
src/ui/                  peças reutilizáveis (Botao, Acordeao, Contador, Reveal…)
src/temas/               tokens de cor e tipografia por tema
scripts/                 imagens, validação, prova do template
.lpflow/                 base do checklist herdada pelos repos gerados
```

Regras para quem (ou o que) edita um repo gerado: `CLAUDE.md`.
