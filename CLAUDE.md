# lp-template

Landing page de advogado gerada pela Fábrica de LPs da E3. A página inteira sai de `conteudo.json`; os componentes, os temas e o deploy são fixos e iguais em todos os repos gerados.

## O que pode ser editado neste repositório

- `conteudo.json`: todo o texto, a ordem das seções, o tema, as mensagens de WhatsApp, as pendências.
- `src/modelos/<id>/`: um layout completo (Header, Footer, seções, tokens); `conteudo.modelo` escolhe, `scripts/selecionar-modelo.mjs` gera `src/modelos/atual.ts` no prebuild; contrato em `docs/modelos.md`; catálogo em `src/modelos/catalogo.json`.
- `imagens-origem/`: originais de foto, logo e cenas do tema (fora de `public/` para não irem ao build; o script gera os webp).
- `docs/PENDENCIAS.md`: gerado de `conteudo.pendencias`; não editar à mão.

## O que NUNCA se edita num repo gerado

- `src/**`, `.github/**`, `next.config.ts`, `scripts/**`, `.lpflow/**` (o checklist é escrito só por `lp-checklist`).
- Se a página precisa de algo que o `conteudo.json` não permite, o lugar de mudar é o `lp-template`, e a mudança vale para todos.

## Antes de commitar

```bash
npm run validar && npm run imagens && npm run build
```

## Regras de copy (o schema reprova, mas saiba o porquê)

- Sem travessão. Use dois-pontos ou frase nova.
- Sem promessa de resultado, "honorários a partir de", superlativo ("o melhor escritório"): Provimento 205/2021 da OAB.
- Botão nunca genérico ("saiba mais", "clique aqui"): o rótulo diz o que acontece ao clicar.
- Hero: cada linha até 26 caracteres; subtítulo até 180. Descrição de item até 220.
- Tom conforme o briefing: "informativa" evita apelo comercial; "persuasiva" pode chamar à ação com mais força, sem prometer.

## Seções

Tipos aceitos em `secoes[]`: `hero` (primeiro, único), `frentes`, `numeros`, `sobre`, `credenciais`, `diferenciais`, `paraQuem`, `metodo`, `depoimentos`, `destaque`, `faq` (único), `unidades`, `contato`. Reordenar é mover o objeto no array; remover é apagar o objeto e o item correspondente em `navegacao`.

## Temas

`tema.id` ∈ `editorial` (marfim quente, serifa), `noturno` (escuro, prata), `marfim` (claro, sans, vinho). `tema.paleta` só pode sobrescrever `accent`, `canvas` e `hi`; o contraste é validado.

## Commits

Conventional commits: `feat(conteudo): …`, `fix(conteudo): …`, `chore(imagens): …`, `docs: …`. O CI recusa o resto.
