# Pendências para `21.9.0-next.6` (apenas o que ainda falta)

Origem: validação do app Comercial (`Varejo_2026/Front/Comercial`, branch `migracao-sem-primeng`) com `21.9.0-next.5`. O histórico completo (o que foi resolvido na next.4/next.5) fica em `next5-gaps-consumidor-comercial.md`; aqui só entra o que continua aberto.

Legenda: **P1** regressão funcional · **P2** diferença visível · **P3** polimento. "Contorno no app" = o Comercial já compensa em CSS (`src/styles/app-theme/_ui-kit-compat.scss`, `src/theme.css`); se a lib absorver, o contorno correspondente deve ser removido.

## 1. Regressões (bloqueiam paridade)

| # | Sev. | Componente | Problema | Reprodução | Sugestão |
|---|---|---|---|---|---|
| 1 | **P1** | `ui-date-picker` | Valor **string/ISO ou número** não é exibido e lança `TypeError: reference.getFullYear is not a function`. O `p-datepicker` aceitava e mostrava a data. | Comercial → Funcionários → abrir um funcionário (campo "Nascimento" vazio); idem Arquitetos → detalhes | Coagir em `writeValue`: `string`/`number` → `new Date(v)`; valor inválido → `null`, sem lançar — **Feito (next.6)**: `writeValue` coage string/número e ignora inválidos (e2e). |
| 2 | P2 | `ui-paginator` | Mostra a página "1" quando não há registros (`Mostrando 0 a 0 de 0`). O paginador do Prime não renderizava páginas nesse caso. Confirmado na next.5. | Comercial → Dashboard (qualquer card sem dados) | Não renderizar botões de página quando `totalRecords === 0` — **Verificado**: com 0 registros (filtro global) os links de página não renderizam na next.6 (e2e); não reproduzi o caso do Dashboard, reconferir sem contorno. |

## 2. Diferenças visuais que o app contorna (a lib poderia absorver)

| # | Sev. | Componente | Diferença vs. Aura/PrimeNG | Contorno no app |
|---|---|---|---|---|
| 3 | P2 | `smz-ui-table` | Coluna ordenada sem destaque (Aura: fundo primary-50, texto primary-700); zebra usa `surface-0` (cor do fundo da página) e hover `surface-3`; `p-datatable-sm` com padding .75rem (Aura .5rem) | `.p-datatable-*` no compat — **Feito (next.6)** coluna ordenada, zebra e `sm` (.5rem). |
| 4 | P2 | `smz-ui-table` (ícones) | Sort/filtro com Font Awesome sólido (`fa-sort`, `fa-filter`); Prime usava SVGs finos (`sort-alt`, `filter`). Botão do filtro de coluna sem tamanho/forma (Aura: 2.5rem redondo, cinza) | máscaras CSS (`_ui-kit-compat-icons.scss`) — **Parcial (next.6)**: botão de filtro redondo 2rem; ícones seguem Font Awesome. |
| 5 | P2 | `smz-ui-table` (filtro de coluna) | Painel `.p-column-filter-overlay` sem skin (fundo, borda, sombra, padding) | skin no compat — **Feito (next.6)**: skin do painel do filtro. |
| 6 | P2 | `smzButton` (só ícone) | 29×29 (`h-control`) vs 35×35 redondo do Aura; com `severity=secondary variant=text` a largura vira 42px (conflito `px-control-x` × `!px-0`); `secondary` text mais escuro que o do Aura; `help` perdeu a cor | `button[smzButton].aspect-square` — **Parcial (next.6)**: largura fixa em botão só-ícone; `help`/cores seguem tokens. |
| 7 | P2 | `ui-card` | Só classes Tailwind (`p-5`, borda, `rounded-card`); sem hooks `.p-card-*`; Aura: sem borda, sombra leve | `ui-card.border`, `.prime-full-page-card > div` — **Feito (next.6)**: card sem borda; hooks `.p-card-*` (next.5). |
| 8 | P2 | `ui-select-button` | Visual diferente do Aura (trilho cinza + item ativo branco elevado); sem default `optionLabel="label"`/`optionValue="value"` (next.5 pode ter ajustado — não reverificado) | CSS + `optionLabel/optionValue` explícitos — **Feito (next.6)**: estilo segmentado; `label`/`value` por padrão (next.5). |
| 9 | P2 | `ui-menu` (popup) | Largura mínima 12rem vs `.p-menu { width: 28em }` global do app | `.cdk-overlay-pane > [role=menu]` — Sem ação na lib (decisão do app). |
| 10 | P2 | tokens de cor | `success/warning/danger` do kit (green-600, amber, red-600) ≠ Aura (green/orange/red 500) | `theme.css` — Tema: ver guia (sobrescrever tokens). |
| 11 | P3 | `smzInputText` / `smzTextarea` | Padding horizontal 1rem (`px-control-x`) vs .625rem do Aura | CSS `!important` — Tema: `--smz-control-px`. |
| 12 | P3 | `smzButton` outlined/sm | Botões "RESTRINGIR/ATUALIZAR" ~10px mais largos que no Aura | — — Sem ação. |
| 13 | P3 | `ui-select` | Chevron e texto com padding maior que o Aura | — — Sem ação. |
| 14 | P3 | foco de campos | `ring-2` vs borda 1px primary do Aura | CSS — Sem ação. |
| 15 | P3 | rodapé de dialog do core | `ui-toolbar.smz-dialog-footer` renderiza borda/fundo (o `p-toolbar` era neutralizado pelo CSS do core) | CSS — **Feito (next.6)**: regra global `ui-toolbar.smz-dialog-footer`. |
| 16 | P3 | menu superior (layout) | Itens ~6px mais largos; chevron do submenu ("Corporativos") não alinhado à direita | — — Sem ação. |

## 3. Tokens/arquitetura (decisão de design da lib)

| # | Tema | Problema | Contorno no app |
|---|---|---|---|
| 17 | Escala tipográfica e de controle | Tokens `--smz-text-*`, `--smz-control-h*` e `--smz-leading` assumem raiz 16px e line-height 1.5; apps com raiz 14px/line-height 1.2 precisam redefinir tudo | `theme.css` — Documentado em `docs/guia-tema-tokens-e-primeflex.md`. |
| 18 | Variáveis legadas | `--surface-N`, `--gray-N`, `--text-color`, `--surface-border`… são redefinidas pelo `layout.scss`/core **depois** do tema do app, então o tema precisa ser carregado por último | `theme.css` depois de `styles.scss` no `angular.json` — Documentado no mesmo guia. |
| 19 | PrimeFlex → Tailwind | Escala de espaçamento diferente (`ml-3` = 1rem no PrimeFlex, .75rem no Tailwind) e o kit usa a escala padrão, então o app não pode sobrescrever `spacing`. Documentar o mapeamento (3→4, 4→6, 5→12, 6→16…) na migração | classes reescritas nos templates — Documentado no mesmo guia (tabela de escala). |

## 4. Não reverificado na next.5

A next.5 diz ter ajustado `ui-color-picker`, `ui-accordion`, `ui-paginator` e `ui-select-button`. O app mascara parte disso com CSS, então vale conferir **sem** os contornos antes de fechar os itens 2, 8 e 14.

## 5. Como validar

1. Subir a `next.6` e reinstalar no Comercial: `npm i --save-exact @ngx-smz/ui-kit@21.9.0-next.6 @ngx-smz/core@21.9.0-next.6 @ngx-smz/layout@21.9.0-next.6`.
2. Remover do compat os blocos correspondentes a cada item resolvido e refazer a comparação antes × depois (`.migracao-visual`, scripts `capture.mjs`/`diff.mjs`).
3. Item 1: abrir detalhe de funcionário/arquiteto e confirmar "Nascimento" preenchido e sem `TypeError` no console.
4. Item 2: Dashboard sem registros não deve mostrar a página "1".

## 6. Registro de itens novos
- **next.6** publicada com os itens acima; o que não foi tratado fica como contorno no app (itens 9–14, 16).
