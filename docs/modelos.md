# Modelos: como portar uma landing page existente para o motor

Um **modelo** é um layout completo (cabeçalho, seções, rodapé e tokens visuais)
que lê o mesmo `conteudo.json` de todos os outros. O motor (schema, imagens,
checklist, CI, deploy, worker da fábrica) não muda por modelo; só a pasta
`src/modelos/<id>/` muda. O redator da fábrica escolhe o `modelo` pelo perfil
do escritório usando `src/modelos/catalogo.json`.

## Contrato de uma pasta `src/modelos/<id>/`

```
src/modelos/<id>/
  index.tsx          export { Header } · export { Footer } · export { renderizarSecao }  (+ import "./tokens.css")
  Header.tsx         Header({ nav, hrefWhatsApp, idHero, marca }: PropsHeader)
  Footer.tsx         Footer()
  tokens.css         html[data-modelo="<id>"] { --color-*, --font-*, --text-* … }  (só o que difere do globals.css)
  secoes/            um componente por `tipo` do schema, com props { id: string; dados: DadosDe<"tipo"> }
    registro.tsx     renderizarSecao(secao: Secao) com switch exaustivo (igual ao de base)
    Hero.tsx …       nomes em PascalCase; o provar-template lista esta pasta como blocos do checklist
```

- `PropsHeader` é o mesmo tipo de `src/modelos/base/Header.tsx`; `nav` vem de
  `NAV` (`@/conteudo/carregar`), `marca` é um `ReactNode` (`<Marca />`, que
  troca logo por nome curto sozinho). O cabeçalho é client component (menu,
  Escape, inert); copie a lógica de acessibilidade de `base/Header.tsx` e mude
  só a apresentação.
- O cabeçalho precisa caber numa linha em 1024 e 1280 px com qualquer conteúdo
  válido (até 7 itens de menu, logo larga), porque o QA da fábrica
  (`layout.cabecalho`) segura a entrega quando algo é cortado, se sobrepõe ou
  quebra. Breakpoint fixo não garante isso. Ponha `ref` na barra (a `div` flex
  com marca, nav e CTA) e use `useCabecalhoCabe` (`@/ui/useCabecalhoCabe`),
  que mede com a regra do QA e devolve o nível: com `nivel === 1`, o CTA usa o
  rótulo curto ("WhatsApp"); com `nivel === 2`, troque o `lg:`/`xl:` da nav
  desktop, do botão de menu e do painel pela versão recolhida (veja
  `base/Header.tsx`). Prove com o conteúdo de exemplo e com 7 itens e logo
  larga.
- Os 13 tipos de seção do schema (`hero`, `frentes`, `numeros`, `sobre`,
  `credenciais`, `diferenciais`, `paraQuem`, `metodo`, `depoimentos`, `destaque`,
  `faq`, `unidades`, `contato`) precisam existir; se a página de origem não tinha
  um deles, crie a versão mais simples coerente com o visual do modelo. O
  `renderizarSecao` é exaustivo: tipo sem componente é erro de compilação.
- Só `hero` tem `<h1>`; toda seção é `<section id={id} aria-labelledby=…>`;
  o `id` vem do JSON (`conteudo.secoes[].id`), a navegação aponta para eles.
- Imagens: `conteudo.imagens.{hero,retrato,apoio[]}` via `Figura` ou
  `FundoImagem` (`@/ui`), nunca `<img src>` fixo; logo via `<Marca />`.
  Nenhum arquivo em `public/` é do modelo: as fotos vêm do cliente.
  Sem foto do cliente (`imagens.retratoReal: false`, alt vazio), o retrato
  é um fundo escuro liso na faixa escura da marca (F22), nunca foto de banco:
  o modelo tem de ficar bem com esse bloco (sem depender de rosto). Na
  página escura (noturno) o bloco é um tom +0,07 de L (OKLab, mesmo matiz)
  acima do fundo da seção do retrato, com borda clara de 2 px (F24): modelo
  novo com tema noturno entra na tabela `FUNDO_NOTURNO` de
  `scripts/imagens.mjs` e de `lpflow-saas/worker/etapas/retrato-vazio.ts`.
- CTAs: `linkDoCta(dados.cta)` / `linkWhatsApp(origem)`; toda `origem` de CTA
  precisa existir em `conteudo.whatsapp.porOrigem` (o schema valida).
- Botões de WhatsApp na cor da marca. A opção `tema.whatsappVerde` (verde do
  WhatsApp) só vale nos modelos com `"opcoes": ["whatsappVerde"]` no catálogo
  (hoje: `sms`; o `perfil` diz ao redator quando ligar): o layout põe `data-whatsapp="verde"` no `<html>` e o `tokens.css` do
  modelo define `--wa-fundo`, `--wa-fundo-hover` e `--wa-tinta` sob
  `html[data-modelo="<id>"][data-whatsapp="verde"]`; o `WhatsAppFlutuante`
  compartilhado usa essas variáveis com a marca de fallback, então os outros
  modelos não mudam.
- Reutilize `src/ui/*` (Botao, Cartao, Acordeao, Contador, Reveal, Parallax,
  Figura, FundoImagem, TituloSecao, Icones) quando o visual permitir; componentes
  próprios do modelo ficam dentro da pasta dele (`src/modelos/<id>/ui/`).
- Tokens: o layout usa as classes semânticas do `globals.css` (`bg-canvas`,
  `text-hi`, `text-mid`, `bg-panel`, `border-line`, `bg-accent`,
  `text-on-accent`, `font-display`, `font-sans`, `gutter`, `display`, `text-h2`…).
  O `tokens.css` do modelo redefine as variáveis (`--color-canvas`,
  `--font-display`…) dentro de `html[data-modelo="<id>"]`, e pode declarar
  `html[data-modelo="<id>"][data-tema="noturno"]` se suportar mais de um tema.
  Como o `tokens.css` do modelo entra no bundle antes de `globals.css`/temas,
  use o seletor `html[data-modelo="<id>"][data-tema]` (especificidade maior)
  para a paleta do modelo vencer a do tema; três portagens tropeçaram nisso.
  Contraste mínimo: hi/canvas ≥ 7:1, mid ≥ 4.5:1, on-accent/accent ≥ 4.5:1
  (o checklist mede). Fontes só do `src/temas/fontes.ts` (fontsource, sem
  next/font/google); se o modelo precisa de outra família, adicione o pacote
  `@fontsource-variable/<x>` e o import lá.

## O que o checklist cobra de todo modelo (39 itens; `node scripts/provar-template.mjs --modelo <id>` tem que sair 0)

- Alvos de toque ≥ 44×44 (`min-h-11 min-w-11` em links/botões, inclusive o link
  da marca com logo quadrado), `:focus-visible` visível, navegação por teclado.
- `useReducedMotion` em tudo que anima (Reveal/Parallax/Contador já fazem);
  nada nasce invisível sem JS (`html:not(.js)` no globals.css cobre os
  componentes do `@/ui`; componentes próprios seguem o mesmo padrão).
- Sem overflow horizontal em 375 px; hero cabe em 100svh com título de até 26
  caracteres por linha (limite do schema); texto do corpo ≥ 17 px.
- Landmarks: `header`, `main`, `footer`, `nav aria-label`; um só `h1`.
- Nenhum `TODO` em `src/`; sem travessão em copy fixa; nenhuma palavra do
  léxico da OAB em texto fixo do modelo (rótulos vêm do JSON).
- `npm run build`, `npx tsc --noEmit`, `npx eslint src`, `npx prettier --check src`.

## Fluxo para portar

1. Estude a página de origem (repo local em `~/Projetos/<origem>` ou clone):
   seções na ordem, grid, tipografia, paleta, motion, cabeçalho e rodapé.
2. Crie `src/modelos/<id>/` copiando `base/` como esqueleto e substitua a
   apresentação seção a seção pelo visual da origem, mantendo props e ids.
3. Registre no `src/modelos/catalogo.json`: `id`, `nome`, `origem`, `perfil`
   (para quem o modelo combina: área, tom, porte) e `temas` suportados.
   Opcional (F16): `buscaImagens`, termos do acervo do Magnific para as
   fotos do modelo, do específico ao genérico, em pt-BR ou inglês, sem
   pessoas (ex.: `["paisagem rural", "aerial farmland"]`). A fábrica busca
   esses termos antes das cenas genéricas de escritório no hero e nos apoios
   sem área; sem o campo, vale o padrão do worker (`acervo-termos.ts`).
   Opcional: `opcoes`, chaves de `tema` que o modelo obedece além de `id` e
   `paleta` (hoje só `"whatsappVerde"`); a fábrica tira do conteúdo a opção
   que o modelo não declara.
4. `node scripts/provar-template.mjs --modelo <id>` até 39/39; depois
   `node scripts/demo.mjs --modelo <id> --tema <t> --imagens <pasta>` para a
   demo pública (`--conteudo docs/exemplos/<id>.json` quando o modelo tem um
   exemplo próprio; conta e opções no README).
5. Nada da origem (fotos, logos, textos do cliente) entra no repo.

## Aposentar um modelo

Modelo que a fábrica não deve mais escolher sai de `modelos` e vai, com a
entrada inteira, para `aposentados` no `catalogo.json` (mais `aposentadoEm` e
`motivo`). A pasta `src/modelos/<id>/` fica: o schema e o
`selecionar-modelo.mjs` aceitam os aposentados, então as LPs que já usam o
modelo continuam validando e buildando mesmo depois de levar o template atual
(`atualizar-template` do worker). O redator, o painel Modelos do LP Flow e a
troca de modelo por comentário só enxergam `modelos`. Mantenha a cópia do
catálogo no LP Flow (`src/lib/lp-fabrica/catalogo-modelos.json`) igual.
Aposentado em 19/11/2026: `territorio`.
