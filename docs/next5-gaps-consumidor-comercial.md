# Gaps para `21.9.0-next.5` (achados migrando o app Comercial com `next.4`)

Origem: projeto consumidor `Varejo_2026/Front/Comercial`, branch `migracao-sem-primeng`. Com a `next.4` o app compila (dev e produção) e passa no lint, mas os itens abaixo exigiram remover recurso ou aceitar comportamento diferente. Este arquivo é **vivo**: acrescente itens conforme a validação no navegador avançar.

Legenda de status: `aberto` | `em andamento` | `feito (versão)`.

## 1. Lacunas da lib (comportamento perdido no consumidor)

| # | Componente | O que falta | Impacto no Comercial | Onde | Status |
|---|---|---|---|---|---|
| 1 | `ui-dialog` | `draggable`, `resizable`, `maximizable`, `position` e método `maximize()` / propriedade `maximized` | Dialog de anexos perdeu arrastar, redimensionar, maximizar e alternar posição (esquerda/direita/topo/base); dialogs legados não abrem maximizados (`maximizeOnOpen`/`responsive` mobile) | `src/app/theme/layout/layout.component.html`, `src/app/@legacy/modules/smz-dialogs/features/general-dialog/general-dialog.component.{html,ts}` (TODO no `.ts`) | feito (21.9.0-next.5) |
| 2 | `ui-dialog` | slot de cabeçalho: no Prime era `<p-header>`; hoje só `smzTemplate="header"` (já aplicado, validar visual com botões no header) | botões de zoom/posição ficam no header | `layout.component.html` | aberto (validar) |
| 3 | `ui-tree-table` | `filteredNodes` (nós após filtro global/colunas) e filtro em geral (`filterGlobal`, `globalFilterFields`, `filters`) | "Copiar lista de pedidos" copia todos os nós, ignorando o filtro (TODO no código) | `processing-list`, `pos-processing-list`, `processing-tree`, `shipment-list` (`copySellingOrderList`) | feito (21.9.0-next.5) |
| 4 | `ui-tree-table` | `showCurrentPageReport` (texto "Mostrando x de y") e `rowHover` | removidos do template | `pos-processing-list.component.html` | feito (21.9.0-next.5) |
| 5 | `ui-tree-table` | `clear()` (usado pelos managers de consulta: `this.treeTable.clear()`) | chamada protegida por `?.clear != null`, hoje não limpa filtros/ordenação | `queries/by-item/services/query-manager.service.ts`, `queries/by-selling-order/services/*manager*` | feito (21.9.0-next.5) |
| 6 | `SmzConfirmation` | severidade `success` no botão aceitar (só `primary` e `danger`) | confirmações de aprovar/receber pedido ficaram na cor primária em vez de verde | `selling-orders-confirmation.service.ts` | feito (21.9.0-next.5) |
| 7 | `smzTextarea` | `autoResize` | textareas de observações de entrega/geral não crescem | `delivery-card.component.html`, `general-card.component.html` | feito (21.9.0-next.5) |
| 8 | `ui-input-mask` | input `type` (ex.: `password`/`tel`) | binding removido | `@legacy/.../input-mask.component.html` | feito (21.9.0-next.5) |
| 9 | `ui-checkbox` | `inputId` (existe em outros controles) | removido; `id` fica só via `name` | `@legacy/.../checkbox.component.html` | feito (21.9.0-next.5) |
| 10 | `ui-color-picker` | output de mudança (Prime tinha `(onChange)`) | contornado lendo `control.value`; sem evento | `@legacy/.../color-picker.component.html` | feito (21.9.0-next.5) |
| 11 | `ui-accordion` | evento ao abrir painel (Prime `(onOpen)`) e `transitionOptions` | handler era no-op; removidos | `selling-order-details-page.component.html` | feito (21.9.0-next.5) |
| 12 | `ui-file-upload` | `files` é `protected`; sem modo `basic` | legado passou a usar o evento `(selected)`; layout do modo básico pode diferir | `@legacy/.../file-upload.component.{html,ts}` | feito (21.9.0-next.5) |
| 13 | `SmzUiMenuItem` | `data` tipado como `unknown` | precisou de cast `as any` em `event.item.data` | `architect-details.component.ts`, `customer-details.component.ts` | feito (21.9.0-next.5) |
| 14 | `SortEvent` | tipo do `customSort` do `p-table` não é exportado pelo core | interface local no app | `selling-orders.table.ts` | feito (21.9.0-next.5) |
| 15 | `BlockableUI` | contrato do `ui-block-ui` com `[target]` não ficou claro (`SmzBlockableUi` existe) | `DocumentViewerComponent` deixou de declarar a interface; validar bloqueio da tela | `document-viewer.component.ts`, `buying-order-document.component.html` | aberto (validar) |
| 16 | Prime `p-menubar`, `p-splitbutton`, `p-slider` | sem equivalente | módulos importados mas sem uso nos templates; removidos | `*.module.ts` | decisão: sem ação |

## 2. Para validar visualmente (depende do app com backend)

Nada disto foi aberto no navegador (só a tela de login). Quando houver dados/backend, percorrer e anotar divergências aqui:

- [ ] Layout/menu/topbar/sidebar e modo escuro (`:root.app-dark`)
- [ ] Tabelas `p-table` do fork (ordenação, filtro, paginação, seleção, edição, export) e `smz-ui-table`
- [ ] Tree-tables (consultas, processamento, expedição, catálogo, preços, estoque)
- [ ] Formulários (todos os controles, validação, datepicker em range, `numberOfMonths`)
- [ ] Dialogs do core (`SmzDialogBuilder`), dialog de anexos, confirmações
- [ ] Toasts, tooltips, popovers, menus popup, tabs, accordion, panel, card, float-label, splitter, chart
- [ ] Equivalência de espaçamento/raio/cor do tema teal (`src/theme.css`)

## 3. CSS do app que dependia do Prime

~60 arquivos SCSS ainda têm seletores `.p-*` (`.p-button`, `.p-inputgroup`, `.p-select`, `.p-multiselect`, `.p-panel-header`, `.p-card-content`, `.p-toast*`…). Não foram removidos por falta de conferência no DOM. Para cada um: abrir a tela, checar se a classe ainda é emitida (a tabela continua emitindo `.p-datatable*`) e então reescrever com Tailwind/tokens `--smz-*` ou apagar. Em `_prime-fixes.scss` há `var(--p-*)` com fallback (inputgroup/inputtext) que hoje não resolvem. Se algum componente do kit deveria emitir classe `.p-*` e não emite (ex.: dialogs sem fundo), registrar como bug de lib aqui.

## 4. Passos para gerar a `next.5`

1. Branch na lib, tratar os itens `aberto` desta lista (prioridade: 1, 3, 6, 7, 13, 14).
2. Subir `21.9.0-next.5` nas três libs (`ui-kit`, `core`, `layout`), atualizar `docs/publishing-prerelease.md` e `CHANGELOG.md`.
3. Publicar com `--tag next` na ordem kit → core → layout (`--dry-run` antes).
4. No Comercial: `npm i --save-exact @ngx-smz/ui-kit@21.9.0-next.5 @ngx-smz/core@21.9.0-next.5 @ngx-smz/layout@21.9.0-next.5`, desfazer os contornos/TODOs correspondentes (buscar `TODO(lib)` em `src/`) e rebuildar.


## 6. Achados da comparação visual/funcional antes × depois (Comercial, `next.4`)

Metodologia: app original (`staging`, PrimeNG) em `:4020` × app migrado em `:4019`, mesmo viewport (1440x900), mesmo usuário/API de desenvolvimento, screenshots por Playwright. Itens **P0** quebram funcionalidade.

### P0 — regressões funcionais da lib

| # | Onde | Problema | Reprodução | Causa provável / sugestão |
|---|---|---|---|---|
| P0-1 | core `smz-menu` (comportamento `overlay`, usado por todo menu de linha de `smz-ui-table`) | O callback do item (`.menu().item(..).setCallback(row => ...)`) recebe `{ originalEvent, item }` em vez do **dado da linha**; `confirmable`, `dataMap`, `routerLink`/`queryParams` e `hasClaimAccess` também deixam de ser aplicados. "Abrir Detalhes" navega para `/customers/undefined` e a tela fica presa em "Carregando…" (`GET /api/customers/undefined` pendente). | Comercial → Clientes → botão ☰ da linha → "Abrir Detalhes". Idem Arquitetos e demais listas. | O modo `inline` usa `smzMenuItemAction` (`SmzMenuItemActionsDirective.resolveCommand`, que chama `item.command(data)`), mas o modo `overlay` entrega o `model` direto ao `<ui-menu>`, cujo `item.command?.({ originalEvent, item })` (kit `menu.component.ts`) não conhece `data`. Fix: no `toggle()` do `SmzMenuComponent`, mapear cada item do `menuItems` para um `command` que reutilize a lógica de `resolveCommand` (confirmação, `dataMap`, `routerLink`, `data`). Cobrir com teste do builder. | **Feito (next.5)**: `executeSmzMenuItem` compartilhado entre inline e overlay; coberto por e2e (`menu-actions`).

### Outras lacunas/diferenças da lib (o app contornou em CSS quando possível)

| # | Componente | Diferença | Contorno no app |
|---|---|---|---|
| V-1 | tokens do kit | Escala tipográfica/altura de controle assumem raiz 16px e `line-height` 1.5; o Comercial usa raiz 14px, Source Sans e `line-height` 1.2 | `src/theme.css` redefine `--smz-text-*`, `--smz-leading`, `--smz-control-h*`, `--smz-font-sans` |
| V-2 | tema | Nenhum token para escala `surface-N` legada (`--surface-50..900`, `--gray-*`, `--text-color`, `--surface-border`…): o `layout.scss` redefine depois do `theme.css` do app | `theme.css` carregado **depois** de `styles.scss` e redefine as variáveis legadas |
| V-3 | `smz-ui-table` | Zebra usa `surface-0` (cor do fundo da página) e hover `surface-3`; coluna ordenada sem destaque; `p-datatable-sm` com padding 0.75rem | `_ui-kit-compat.scss` |
| V-4 | `smz-ui-table` (sort/filtro) | Ícones são Font Awesome sólidos (`fa-sort`, `fa-filter`); o Prime usava SVGs finos (`sort-alt`, `filter`); botão de filtro de coluna sem tamanho/forma (Aura: 2.5rem redondo) | máscara CSS com os SVGs do Prime em `_ui-kit-compat-icons.scss` |
| V-5 | `smz-ui-table` (filtro de coluna) | Painel `.p-column-filter-overlay` sem skin (fundo, borda, sombra, padding) — aparece "solto" sobre a tabela | skin no `_ui-kit-compat.scss` |
| V-6 | `ui-paginator` | Botões 28px quadrados vs 35px redondos; mostra a página "1" quando há 0 registros (Prime esconde); sem fundo próprio | CSS (`.smz-paginator`) **Corrigido (next.5).** |
| V-7 | `ui-card` | Emite só classes Tailwind (`p-5`, borda, `rounded-card`), sem hooks `.p-card-*`; o `SimpleCardPage` do app precisava de corpo sem padding | CSS `.prime-full-page-card > div` **Corrigido (next.5).** |
| V-8 | `ui-select-button` | Sem default `optionLabel="label"`/`optionValue="value"` (Prime tinha) → renderiza `[object Object]`; visual diferente do Aura (trilho cinza + item branco) | `optionLabel/optionValue` explícitos + CSS **Corrigido (next.5).** |
| V-9 | `smzButton` | Botão só-ícone: 29×29 (h-control) vs 35×35 redondo do Aura; com `severity=secondary variant=text` a largura vira 42px (conflito `px-control-x` × `!px-0`); `secondary` text mais escuro que o do Aura; `help` perdeu a cor (pin roxo ficou preto) | CSS em `button[smzButton].aspect-square` |
| V-10 | semântica de cores | `success/warning/danger` do kit diferem do Aura (green-600, amber, red-600 vs green-500, orange-500, red-500) | tokens em `theme.css` |
| V-11 | `ui-menu` (popup) | Largura mínima 12rem vs `.p-menu { width: 28em }` global do app | CSS `.cdk-overlay-pane > [role=menu]` |
| V-12 | menu superior (layout) | Itens ~6px mais largos que no original; chevron do item "Corporativos" não fica alinhado à direita | não contornado |
| V-13 | foco | Campos usam `ring-2`; Aura usava borda 1px primary | CSS |
| V-14 | rodapé de dialog do core | `ui-toolbar.smz-dialog-footer` renderiza borda/fundo (o `p-toolbar` era neutralizado pelo CSS do core) | CSS **Corrigido (next.5).** |
| V-15 | PrimeFlex | Escala de espaçamento do PrimeFlex (`ml-3`=1rem) difere da do Tailwind (`ml-3`=.75rem) e o kit usa a escala padrão do Tailwind (não dá para sobrescrever `spacing` no app) → app reescreveu classes (3→4, 4→6, 5→12…); `justify-content-*`/`align-items-*`/`flex-column` também | reescrita de classes nos templates |

## 5. Registro de itens novos

Acrescente aqui (data, tela, o que esperava, o que aconteceu, componente/versão):

- **next.5** — resumo do que a lib passou a oferecer: `ui-dialog` (`draggable`, `resizable`, `maximizable`, `[(maximized)]`, `maximize()`, `position`); `ui-tree-table` (`filterGlobal`, `filter`, `filteredNodes`, `globalFilterFields`, `filterMode`, `clear()`, `rowHover`, `showCurrentPageReport`); `SmzConfirmation.acceptSeverity` com `success`/`warning`; `smzTextarea [autoResize]`; `ui-input-mask [type]`; `ui-checkbox [inputId]`; `ui-color-picker (changed)`; `ui-accordion (opened)/(closed)`; `ui-file-upload.files` público; `SmzUiMenuItem.data: any`; `SortEvent` exportado pelo core; `ui-select-button` lê `label`/`value` por padrão; paginador sem links com 0 registros; hooks `.p-card-*`/`.p-panel-*`; rodapé de dialog sem borda. Não tratados: itens 2 e 15 (validar no app), 16 (sem ação), V-1/V-2/V-10/V-12/V-13/V-15 (tema/escala, ajuste no `theme.css` do app) e V-3/V-4/V-5/V-9/V-11 (visual da tabela/botão: contornados no app).


## 7. Validação da `21.9.0-next.5` no Comercial (para a `next.6`)

**Confirmado corrigido na next.5** (e já desfeito no app o contorno correspondente): P0-1 (menu de linha passa o dado: "Abrir Detalhes" abre `/customers/<id>` e a página carrega), `ui-dialog` (`draggable`/`resizable`/`maximizable`/`position`/`maximize()`), `ui-tree-table` (`filteredNodes`, `showCurrentPageReport`, `rowHover`), `acceptSeverity: 'success'`, `autoResize`, `ui-input-mask[type]`, `ui-checkbox[inputId]`. Build de dev e produção e lint passam.

**Novos achados:**

| # | Severidade | Componente | Problema | Reprodução |
|---|---|---|---|---|
| N5-1 | **P1 (regressão)** | `ui-date-picker` | Valor recebido como **string/ISO** (ou número) não é exibido e lança `TypeError: reference.getFullYear is not a function`. O `p-datepicker` aceitava e mostrava `06/12/1978`. Campo "Nascimento" fica vazio. | Comercial → Funcionários → abrir um funcionário (e Arquitetos → detalhes). Sugestão: coagir em `writeValue` (`typeof v === 'string' \|\| typeof v === 'number' ? new Date(v) : v`, ignorando inválidos). |
| N5-2 | P2 | `ui-input` (`smzInputText`) | Padding horizontal 1rem (`px-control-x`) vs 0.625rem do Aura; texto dos campos ~5px mais à direita | qualquer formulário (contornado em CSS) |
| N5-3 | P3 | `smzButton` outlined/sm | Botões "RESTRINGIR/ATUALIZAR" ~10px mais largos que no Aura (padding 1rem) | Detalhe do cliente |
| N5-4 | P3 | `ui-select` | Chevron e texto com padding maior que o Aura | formulários de detalhe |
| N5-5 | P3 | layout | Itens do menu superior ~6px mais largos; chevron de submenu não alinhado à direita | menu Sistema → Corporativos |
