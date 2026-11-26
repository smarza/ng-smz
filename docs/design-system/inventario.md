# Design System SMZ — inventário (M0)

Marco M0 da épica [#89](https://github.com/smarza/ng-smz/issues/89). Este documento mede o estado atual das três bibliotecas. As decisões estão em [`adr-0001-contrato-de-tema.md`](./adr-0001-contrato-de-tema.md).

## Como os números foram obtidos

```bash
node scripts/design-system-inventory.mjs          # tabela no terminal
node scripts/design-system-inventory.mjs --md     # as tabelas do apêndice
node scripts/design-system-inventory.mjs --json   # por grupo e por arquivo
```

O script lê `src/`, `resources/` e `themes/` de cada lib (sem `*.spec.ts`, sem comentários de bloco) e conta por expressão regular. É uma ordem de grandeza e um baseline para o gate do M1, não uma análise de CSS: um valor fixo legítimo (uma paleta de gráfico, um `z-index`) conta igual a um valor que deveria ser token.

Colunas:

| Coluna | O que conta |
|---|---|
| `ui-*` | utilitários semânticos do preset do kit (`bg-ui-primary`, `rounded-control`, `h-control`, `text-ui-sm`…). Já é token. |
| `--smz` | referências diretas a `--smz-*`. Já é token. |
| `hex`, `rgb()` | cores literais. |
| `var legada` | `var(--…)` fora do prefixo `--smz-` (`--surface-*`, `--text-color`, `--primary-color`…). |
| `!imp` | `!important` em folha de estilo. |
| `decl. fixa` | declarações SCSS/CSS de tamanho de fonte, peso, raio, sombra, opacidade, transição, padding, margem, borda e dimensão com número literal (sem `var()` nem variável Sass). |
| `tw cor` | cor da paleta do Tailwind (`bg-slate-100`, `text-white`). |
| `tw [x]` | valor arbitrário do Tailwind (`w-[30px]`, `shadow-[…]`). |
| `tw raio`, `tw sombra`, `tw opac.`, `tw fonte`, `tw peso`, `tw dur.` | utilitários de escala fixa do Tailwind. |
| `util. legado` | vocabulário herdado do `tailwindcss-primeui` (`bg-primary`, `text-color`, `bg-surface-100`, `rounded-border`). |
| `util. core` | vocabulário do preset do core (`bg-surface-a`, `text-text-color`). |
| `p-*` | classes PrimeNG/PrimeFlex usadas como gancho. |
| `tw espac.` | espaçamento e dimensão do Tailwind (`p-4`, `gap-2`, `h-10`). Informativo: não entra na coluna `dívida` (ver ADR, decisão 7). |
| `dívida` | soma de tudo, menos `ui-*`, `--smz` e `tw espac.`. |

## Resumo

| Lib | Arquivos | Já em token (`ui-*` + `--smz`) | Dívida |
|---|--:|--:|--:|
| `@ngx-smz/ui-kit` | 76 | 1000 | 191 |
| `@ngx-smz/core` | 1168 | 130 | 7370 |
| `@ngx-smz/layout` | 50 | 27 | 561 |

A leitura do issue se confirma: o kit está quase todo sobre tokens globais, e o core e o layout quase nada.

## O sistema de tema que existe hoje

- **Tokens**: `projects/ngx-smz-ui-kit/themes/default.css`, 48 variáveis `--smz-*`, todas globais (26 cores, 8 de tipografia, 8 de controle, 3 raios, 2 sombras, 1 duração). O modo escuro redefine 14 cores sob `:root[data-smz-mode='dark']`, `:root.app-dark` e `:root.dark`.
- **Cores em canais RGB** (`37 99 235`), para o Tailwind aplicar opacidade (`bg-ui-primary/10`). É o que impede cor com alfa próprio ou `color-mix`.
- **Preset Tailwind do kit** (`tailwind.preset.js`): mapeia os tokens para utilitários (`ui-*`, `rounded-control`, `h-control`, `shadow-card`…) e mantém o vocabulário do `tailwindcss-primeui` como alias. A escala `surface-0…950` desse alias é fixa em hexadecimal e não muda no modo escuro.
- **Preset Tailwind do core** (`projects/ngx-smz-ui/tailwind.preset.js`): `important: true` e 28 cores apontando para variáveis legadas (`--surface-a`, `--text-color`, `--primary-color`…).
- **`SmzThemeService`** (kit): sobrescreve `--smz-color-*` no `<html>` em runtime. Só cores, só hexadecimal ou canais.
- **Variáveis legadas**: o `layout.scss` de `@ngx-smz/layout` define `--surface-*`, `--text-color` etc. a partir dos `--smz-*`.
- **Não existe** camada de token por componente, tipo TypeScript do tema, tema por escopo nem props padrão por componente.
- **Tailwind v3.** As classes do kit são compiladas pelo Tailwind do app consumidor (`tailwind.content.js`), então a configuração do app (`important`, `spacing`, `screens`) afeta os componentes do kit.

## `@ngx-smz/ui-kit`

Cerca de 47 primitivos, sem SCSS: todo o estilo está em classes Tailwind dentro dos `.ts`. São 906 usos de utilitário semântico contra 191 valores fixos. Os fixos se concentram em poucas categorias:

| Categoria | Ocorrências | Exemplos |
|---|--:|---|
| Raio | 62 | `rounded-full` (41), `rounded` (18) |
| Opacidade | 39 | `disabled:opacity-50` (21), `disabled:opacity-40` (10), `opacity-50` (7) |
| Valor arbitrário | 39 | `w-[30px]`, `text-[11px]`, `leading-[18px]`, `max-h-[90vh]`, `z-[2000]`, `shadow-[0_12px_32px_-8px_rgb(…)]` |
| Peso de fonte | 24 | `font-medium` (18), `font-semibold` (6) |
| Classes `p-*` | 18 | `p-select`, `p-tree`, `p-button` no host, mantidas como gancho para os apps |
| Cor literal | 8 | padrão do `SmzThemeService`, sombras do `default.css` |

Além disso há 529 utilitários de espaçamento e dimensão. A maior parte é estrutura (`flex`, `gap-2` entre ícone e texto), mas uma parte define densidade e precisa virar token: altura de linha de árvore e tabela, padding de painel e de item de overlay, tamanho da caixa de checkbox/radio, largura do botão só com ícone.

O que o consumidor pediu no issue e ainda não tem token no kit:

| Pedido | Hoje no kit |
|---|---|
| Fundo de campo separado do fundo de cartão | campo (`input.directives.ts`) e cartão (`card.component.ts`) usam o mesmo `bg-ui-surface-1` |
| Linha par, hover e linha selecionada de tabela | `surface-*` direto no template (`hover:bg-ui-surface-3`), sem token próprio |
| Opção selecionada (select, listbox, menu, tree) | classes montadas no componente a partir dos tokens globais, sem token próprio |
| Página atual do paginador | `bg-ui-primary/10 text-ui-primary font-medium` fixo no template |
| Peso de fonte do botão | `font-medium` fixo no template |
| Sombra, padding, raio e vão de painel de overlay | `shadow-overlay`/`rounded-overlay` globais; padding e vão fixos |
| Tamanho da caixa de checkbox/radio e da borda | valores fixos |
| Variante padrão (fechar do dialog, "Cancelar") | padrão fixo no componente |

## `@ngx-smz/core`

7370 valores fixos, mas mal distribuídos. Quatro grupos concentram 71% do total:

| Grupo | Dívida | % do core | Observação |
|---|--:|--:|---|
| `smz-layouts/athena` | 1724 | 23% | layout legado, SCSS próprio |
| `smz-layouts/new-athena` | 1715 | 23% | cópia quase idêntica do `athena` (mesmas contagens de hex, rgb e declaração fixa) |
| `resources/scss/extras` | 1177 | 16% | quase tudo é `colors.scss`: classes utilitárias de cor no estilo Materialize (`.materialize-red.lighten-5`), 537 hex e 538 `!important` |
| `smz-layouts/hephaestus` | 587 | 8% | layout legado |
| **Subtotal** | **5203** | **71%** | |
| Resto do core | 2167 | 29% | os módulos com interface de fato |

Os três layouts legados continuam exportados pelo core (`smz-layouts/public-api.ts`) e são usados pelos apps `athena` e `hephaestus` deste repositório. `@ngx-smz/layout` é o shell novo. Eles não entram no contrato: ficam congelados e são depreciados depois que `@ngx-smz/layout` tiver paridade (ADR, decisão 9; lista do que falta em [`paridade-layouts.md`](./paridade-layouts.md)).

No resto do core, os grupos relevantes:

| Grupo | Dívida | Natureza |
|---|--:|---|
| `builders` | 406 | 318 hex são paletas de gráfico e gauge (`smz-charts/models/color-selector.ts`, `smz-gauge/gauge-builder.ts`): dado, vira primitivo de paleta |
| `resources/scss/layouts` | 286 | 13 arquivos `smz-theme-<cor>.scss`, temas legados por cor |
| `smz-tables` | 252 | 202 classes `p-*` (`p-datatable-*`) usadas como gancho, exatamente as que os apps sobrescrevem |
| `smz-messages` | 233 | SCSS com cor e dimensão fixas |
| `smz-layouts` (comum) | 151 | páginas e peças compartilhadas pelos layouts legados |
| `standalones/easy-table` | 129 | paleta do Tailwind direto no template (`bg-slate-*`) |
| `smz-dialogs` + `resources/scss/dialogs` | 190 | 47 `p-*`, 32 `!important` |
| `smz-cards` | 92 | paleta e escala do Tailwind |
| `smz-forms` | 65 | 26 `p-*` |
| `smz-notifications`, `smz-trees`, `smz-faqs`, `smz-access`, `smz-documents` | 27 a 60 cada | misto |
| demais módulos | menos de 30 cada | misto |

O core tem um único uso de utilitário `ui-*` em todo o código. Onde ele já lê token, é por `var(--smz-*)` direto em SCSS (`smz-tables`, `smz-dialogs`, `resources/scss`).

## `@ngx-smz/layout`

| Grupo | Dívida | Natureza |
|---|--:|---|
| `layout/component` | 310 | 281 hex, quase todos em `app.configurator.ts` e `primary-palettes.ts`: paletas oferecidas pelo configurador. É dado de primitivo, não estilo de componente |
| `resources/layout` (SCSS) | 186 | topbar, menu, footer: 89 declarações fixas, 51 variáveis legadas, 36 hex |
| `errors` | 65 | páginas de erro com vocabulário legado e valores arbitrários |

O `app.configurator` já é um embrião do editor: troca paleta primária e superfície em runtime. O editor do M8 o substitui.

## Rede de proteção que existe hoje

- Regressão visual só em `e2e/layout` (épica do grid, #27): 140 baselines (`win32` e `linux`), 4 chamadas `toHaveScreenshot`. Cobre geometria e páginas de formulário/diálogo/tabela em três larguras.
- Não há captura por componente nem por estado (hover, foco, selecionado, desabilitado, inválido), e nada em modo escuro.
- Gates de regressão por baseline já são padrão do repositório (`check:primeng`, `check:legacy-grid`, com JSON de baseline). O gate de valor fixo do M1 segue o mesmo molde, a partir deste script.

## Apêndice: contagem por grupo

### @ngx-smz/ui-kit

| Grupo | arq. | ui-* | --smz | hex | rgb() | var legada | !imp | decl. fixa | tw cor | tw [x] | tw raio | tw sombra | tw opac. | tw fonte | tw peso | tw dur. | util. legado | util. core | p-* | tw espac. | divida |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| `toast` | 2 | 56 | 10 |  |  |  |  |  |  | 21 | 3 |  |  |  | 3 |  |  |  |  | 32 | 27 |
| `button` | 1 | 58 | 3 |  |  |  |  |  |  | 3 | 3 |  | 3 |  | 1 |  |  |  | 5 | 3 | 15 |
| `date-picker` | 2 | 78 |  |  |  |  |  |  |  |  | 9 |  | 3 |  | 2 |  |  |  |  | 64 | 14 |
| `paginator` | 1 | 41 |  |  |  |  |  |  |  |  | 5 |  | 5 |  | 1 |  |  |  |  | 18 | 11 |
| `dialog` | 5 | 30 |  |  |  |  |  |  |  | 4 | 4 |  |  |  | 2 |  |  |  |  | 31 | 10 |
| `card` | 1 | 8 |  |  |  |  |  |  |  |  |  |  |  |  | 1 |  |  |  | 7 | 2 | 8 |
| `select` | 2 | 65 |  |  |  |  |  |  |  |  | 4 |  | 4 |  |  |  |  |  |  | 45 | 8 |
| `tooltip` | 1 | 25 | 11 |  |  |  |  |  | 1 | 5 | 1 |  |  |  | 1 |  |  |  |  | 5 | 8 |
| `panel` | 1 | 16 |  |  |  |  |  |  |  |  | 1 |  |  |  | 1 |  |  |  | 5 | 12 | 7 |
| `pick-list` | 1 | 50 |  |  |  |  |  |  |  |  |  |  | 4 |  | 2 |  |  |  |  | 26 | 6 |
| `menu` | 1 | 31 |  |  |  |  |  |  |  |  | 1 |  | 3 |  | 1 |  |  |  |  | 18 | 5 |
| `select-button` | 1 | 15 | 3 |  |  |  |  |  |  | 3 |  |  | 1 |  | 1 |  |  |  |  | 3 | 5 |
| `tree-table` | 1 | 41 | 2 |  |  |  |  |  |  |  | 3 |  |  |  | 1 |  |  |  | 1 | 37 | 5 |
| `badge` | 2 | 4 |  |  |  |  |  |  |  |  | 2 |  |  |  | 2 |  |  |  |  | 8 | 4 |
| `input-number` | 1 | 23 |  |  |  |  |  |  |  |  | 1 |  | 3 |  |  |  |  |  |  | 14 | 4 |
| `password` | 1 | 23 |  |  |  |  |  |  |  |  | 2 |  | 2 |  |  |  |  |  |  | 11 | 4 |
| `themes` | 1 |  | 64 |  | 4 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 4 |
| `auto-complete` | 1 | 28 |  |  |  |  |  |  |  |  | 1 |  | 2 |  |  |  |  |  |  | 19 | 3 |
| `progress-bar` | 1 | 6 |  |  |  |  |  |  |  | 1 | 2 |  |  |  |  |  |  |  |  | 1 | 3 |
| `radio-button` | 1 | 9 |  |  |  |  |  |  |  |  | 2 |  | 1 |  |  |  |  |  |  | 5 | 3 |
| `tag` | 1 | 3 |  |  |  |  |  |  |  |  | 2 |  |  |  | 1 |  |  |  |  | 3 | 3 |
| `theme` | 1 |  | 1 | 3 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 3 |
| `timeline` | 1 | 9 |  |  |  |  |  |  |  | 1 | 2 |  |  |  |  |  |  |  |  | 24 | 3 |
| `toggle-switch` | 1 | 7 |  |  |  |  |  |  |  |  | 2 |  | 1 |  |  |  |  |  |  | 4 | 3 |
| `checkbox` | 1 | 10 |  |  |  |  |  |  |  |  | 1 |  | 1 |  |  |  |  |  |  | 5 | 2 |
| `color-picker` | 1 | 5 |  | 1 |  |  |  |  |  |  |  |  | 1 |  |  |  |  |  |  | 2 | 2 |
| `drawer` | 1 | 13 |  |  |  |  |  |  |  |  | 1 |  |  |  | 1 |  |  |  |  | 16 | 2 |
| `file-upload` | 1 | 23 |  |  |  |  |  |  |  |  | 1 |  |  |  | 1 |  |  |  |  | 15 | 2 |
| `icon-field` | 1 | 8 |  |  |  |  |  |  |  |  | 2 |  |  |  |  |  |  |  |  | 3 | 2 |
| `listbox` | 1 | 20 |  |  |  |  |  |  |  |  | 1 |  | 1 |  |  |  |  |  |  | 16 | 2 |
| `tabs` | 1 | 10 |  |  |  |  |  |  |  |  |  |  | 1 |  | 1 |  |  |  |  | 5 | 2 |
| `tree` | 1 | 37 |  |  |  |  |  |  |  |  | 2 |  |  |  |  |  |  |  |  | 24 | 2 |
| `tree-select` | 1 | 30 |  |  |  |  |  |  |  |  | 1 |  | 1 |  |  |  |  |  |  | 13 | 2 |
| `accordion` | 1 | 12 |  |  |  |  |  |  |  |  |  |  |  |  | 1 |  |  |  |  | 8 | 1 |
| `block-ui` | 1 | 2 |  |  |  |  |  |  |  | 1 |  |  |  |  |  |  |  |  |  | 1 | 1 |
| `core` | 13 | 25 |  |  |  |  |  |  |  |  | 1 |  |  |  |  |  |  |  |  |  | 1 |
| `input` | 1 | 24 |  |  |  |  |  |  |  |  |  |  | 1 |  |  |  |  |  |  | 1 | 1 |
| `input-mask` | 1 | 13 |  |  |  |  |  |  |  |  |  |  | 1 |  |  |  |  |  |  | 2 | 1 |
| `ripple` | 1 |  |  |  |  |  |  |  |  |  | 1 |  |  |  |  |  |  |  |  |  | 1 |
| `skeleton` | 1 | 3 |  |  |  |  |  |  |  |  | 1 |  |  |  |  |  |  |  |  |  | 1 |
| `confirm` | 1 | 5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 5 | 0 |
| `data-view` | 1 | 2 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 2 | 0 |
| `divider` | 1 | 2 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 4 | 0 |
| `float-label` | 1 | 11 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 10 | 0 |
| `icon` | 1 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `message` | 1 | 3 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 3 | 0 |
| `popover` | 1 | 6 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 | 0 |
| `progress-spinner` | 1 | 1 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 2 | 0 |
| `splitter` | 1 | 10 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 4 | 0 |
| `style-class` | 1 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `toolbar` | 1 | 5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 2 | 0 |
| `types` | 4 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `(raiz)` | 1 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| **total** | 76 | 906 | 94 | 4 | 4 |  |  |  | 1 | 39 | 62 |  | 39 |  | 24 |  |  |  | 18 | 529 | 191 |

### @ngx-smz/core

| Grupo | arq. | ui-* | --smz | hex | rgb() | var legada | !imp | decl. fixa | tw cor | tw [x] | tw raio | tw sombra | tw opac. | tw fonte | tw peso | tw dur. | util. legado | util. core | p-* | tw espac. | divida |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| `smz-layouts/athena` | 70 |  |  | 342 | 154 | 200 | 9 | 1017 |  |  |  |  |  |  |  |  | 1 |  | 1 | 24 | 1724 |
| `smz-layouts/new-athena` | 71 |  |  | 342 | 154 | 190 | 9 | 1017 |  | 1 |  |  |  |  |  |  | 1 |  | 1 | 25 | 1715 |
| `resources/scss/extras` | 6 |  |  | 537 | 86 | 13 | 538 | 3 |  |  |  |  |  |  |  |  |  |  |  |  | 1177 |
| `smz-layouts/hephaestus` | 37 |  |  | 51 | 61 | 108 | 3 | 348 | 4 |  | 1 | 4 | 4 |  | 1 |  |  |  | 2 | 26 | 587 |
| `builders` | 138 |  |  | 318 |  |  |  |  | 26 | 8 | 2 | 4 |  | 1 | 3 |  | 8 | 8 | 28 | 36 | 406 |
| `resources/scss/layouts` | 13 |  |  | 113 | 121 |  |  | 52 |  |  |  |  |  |  |  |  |  |  |  |  | 286 |
| `smz-tables` | 46 |  | 52 |  |  |  | 2 | 34 | 7 |  | 1 |  | 3 | 2 | 1 |  |  |  | 202 | 43 | 252 |
| `smz-messages` | 7 |  |  | 92 | 53 |  |  | 79 |  |  |  |  |  |  |  |  |  |  | 7 |  | 231 |
| `smz-layouts` | 64 |  |  | 47 | 16 | 13 | 3 | 61 | 2 | 1 |  |  |  | 2 |  |  | 1 | 1 | 4 | 36 | 151 |
| `standalones/easy-table` | 25 |  |  | 3 |  |  |  |  | 50 |  | 11 | 4 | 3 | 21 | 19 |  |  |  | 2 | 43 | 113 |
| `smz-dialogs` | 50 |  | 27 |  | 3 |  | 14 | 34 |  |  | 1 |  |  | 3 |  |  | 3 | 2 | 47 | 15 | 107 |
| `resources/scss/dialogs` | 2 |  | 10 | 10 | 3 | 5 | 18 | 44 |  |  |  |  |  |  |  |  |  |  |  |  | 80 |
| `smz-cards` | 36 |  |  | 1 |  |  |  | 2 | 18 |  | 10 | 1 | 1 | 21 | 7 |  | 8 |  | 2 | 75 | 71 |
| `resources/scss/(raiz)` | 11 |  | 38 |  |  | 31 | 15 | 24 |  |  |  |  |  |  |  |  |  |  |  |  | 70 |
| `resources/scss/documents` | 1 |  |  | 19 |  |  |  | 37 |  |  |  |  |  |  |  |  |  |  |  |  | 56 |
| `smz-forms` | 84 |  | 2 |  |  |  |  |  | 10 |  |  |  |  | 11 | 2 |  | 1 | 1 | 26 | 97 | 51 |
| `smz-notifications` | 13 |  |  |  |  | 8 |  | 10 | 7 | 1 | 1 |  |  | 4 | 3 |  |  |  | 16 | 21 | 50 |
| `smz-faqs` | 20 |  |  | 8 | 5 | 7 |  | 20 |  |  |  |  |  |  |  |  |  |  | 2 | 6 | 42 |
| `smz-trees` | 13 |  |  |  |  |  |  |  |  |  | 7 |  |  |  |  |  |  |  | 34 | 8 | 41 |
| `smz-access` | 81 |  |  | 2 |  |  | 2 | 4 | 12 |  | 1 | 1 |  | 7 | 2 |  |  |  | 1 | 13 | 32 |
| `resources/scss/pages` | 1 |  |  | 1 |  | 4 |  | 12 |  |  |  |  |  |  |  |  |  |  |  |  | 17 |
| `smz-tree-with-details` | 7 |  |  |  |  |  |  |  | 1 |  | 2 |  |  | 2 |  |  | 6 | 6 |  | 6 | 17 |
| `resources/scss/overlay-panel` | 1 |  |  |  | 1 | 1 | 5 | 7 |  |  |  |  |  |  |  |  |  |  |  |  | 14 |
| `resources/scss/dock` | 1 |  |  |  | 2 |  |  | 9 |  |  |  |  |  |  |  |  |  |  |  |  | 11 |
| `resources/scss/forms` | 1 |  |  |  |  | 4 | 3 | 4 |  |  |  |  |  |  |  |  |  |  |  |  | 11 |
| `smz-documents` | 45 |  |  |  |  |  |  | 3 | 4 |  |  |  | 1 |  |  |  |  |  |  | 3 | 8 |
| `smz-gauge` | 4 |  |  | 8 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 | 8 |
| `smz-info-date` | 6 |  |  | 3 |  |  |  | 5 |  |  |  |  |  |  |  |  |  |  |  |  | 8 |
| `smz-submit` | 3 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 5 | 1 | 5 |
| `smz-svg` | 8 |  |  |  |  |  |  |  | 4 |  |  |  |  | 1 |  |  |  |  |  | 1 | 5 |
| `common` | 81 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 4 | 1 | 4 |
| `smz-comments` | 13 |  |  |  |  |  | 1 |  |  |  |  |  |  | 2 | 1 |  |  |  |  | 28 | 4 |
| `smz-export-dialog` | 5 |  |  |  |  |  |  |  | 2 |  |  |  |  | 1 | 1 |  |  |  |  | 1 | 4 |
| `standalones/smz-drag-drop` | 10 |  |  |  |  |  |  |  | 2 |  |  |  |  |  |  |  |  |  | 2 |  | 4 |
| `smz-dock` | 5 | 1 |  |  |  |  |  |  | 1 |  |  |  |  | 1 | 1 |  |  |  |  | 9 | 3 |
| `smz-timeline` | 5 |  |  |  |  |  | 2 |  |  |  |  |  |  | 1 |  |  |  |  |  | 4 | 3 |
| `smz-charts` | 6 |  |  |  |  |  |  |  |  |  |  |  |  | 1 |  |  |  |  |  | 1 | 1 |
| `smz-side-content` | 6 |  |  |  |  |  |  | 1 |  |  |  |  |  |  |  |  |  |  |  |  | 1 |
| `resources/scss/role-claims` | 1 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `resources/scss/user-claims` | 1 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `config` | 3 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `environments` | 1 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `logging` | 6 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `rbk-utils` | 44 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `smz-data-info` | 4 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 7 | 0 |
| `smz-excels` | 6 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `smz-html-viewer` | 4 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `smz-menu` | 8 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `smz-multi-tables` | 4 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 2 | 0 |
| `smz-responsive` | 1 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `smz-router-params` | 12 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `smz-toast` | 3 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `smz-ui-block` | 5 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `smz-viewport` | 12 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `(raiz)` | 4 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `standalones/smz-ui-guides` | 4 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `state` | 49 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| **total** | 1168 | 1 | 129 | 1897 | 659 | 584 | 624 | 2827 | 150 | 11 | 37 | 14 | 12 | 81 | 41 |  | 29 | 18 | 386 | 533 | 7370 |

### @ngx-smz/layout

| Grupo | arq. | ui-* | --smz | hex | rgb() | var legada | !imp | decl. fixa | tw cor | tw [x] | tw raio | tw sombra | tw opac. | tw fonte | tw peso | tw dur. | util. legado | util. core | p-* | tw espac. | divida |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| `layout/component` | 9 |  |  | 281 |  | 2 |  |  |  | 2 | 3 |  |  | 5 | 5 |  | 12 |  |  | 31 | 310 |
| `resources/layout (scss)` | 16 |  | 27 | 36 | 8 | 51 | 2 | 89 |  |  |  |  |  |  |  |  |  |  |  |  | 186 |
| `errors` | 5 |  |  | 3 |  |  |  |  |  | 17 | 4 |  |  | 4 | 8 |  | 15 | 14 |  | 57 | 65 |
| `config` | 4 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `layout/service` | 3 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `logging/config` | 3 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `logging` | 3 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `shared/component-injector` | 6 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| `(raiz)` | 1 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |
| **total** | 50 |  | 27 | 320 | 8 | 53 | 2 | 89 |  | 19 | 7 |  |  | 9 | 13 |  | 27 | 14 |  | 88 | 561 |

