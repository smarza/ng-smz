# Changelog — workspace ng-smz

Índice dos registos de alterações por pacote publicável e secção para o **resto do monorepo** (ui-kit, demos, tooling).

O formato segue [Keep a Changelog](https://keepachangelog.com) e [Semantic Versioning](https://semver.org).

## Onde documentar o quê

| Pacote | Ficheiro |
|--------|----------|
| **@ngx-smz/core** | [`projects/ngx-smz-ui/CHANGELOG.md`](projects/ngx-smz-ui/CHANGELOG.md) |
| **@ngx-smz/layout** | [`projects/ngx-smz-ui-layout/CHANGELOG.md`](projects/ngx-smz-ui-layout/CHANGELOG.md) |
| **@ngx-smz/ui-kit**, demos, CI, scripts | Secção **[Unreleased]** abaixo (e futuras secções versionadas neste ficheiro, se aplicável) |

Histórico antigo **antes desta divisão** (um único ficheiro, pesquisável): [`docs/CHANGELOG-legacy-unified.md`](docs/CHANGELOG-legacy-unified.md).

[Unreleased]

### Documentação (`@ngx-smz/ui-kit`)

- **`AI.md`: seção "Workarounds and reporting"** e uma linha no `llms.txt`. Diz ao agente de um app consumidor para não contornar o `@ngx-smz/ui-kit` por fora antes de decidir se a correção é da lib ou do app, o que um relato precisa trazer e como instalar o plugin `smz`. Sem mudança de código.

### Demos, CI e tooling

- **Marketplace de agentes `ng-smz`** na raiz do repositório (`.claude-plugin/`, `.cursor-plugin/`, `.github/plugin/`), instalável no Claude Code, no Cursor e no GitHub Copilot, com o plugin **`smz`** (`plugins/smz`): agent `smz-especialista` e skills `smz-triagem` (decide se o problema de um app consumidor é da lib ou do projeto e varre o app atrás de contornos), `smz-relatorio` (relatório em markdown com projeto e desenvolvedor solicitantes, versões, caso de uso, esperado e obtido, reprodução, causa, contorno e impacto) e `smz-abrir-issue` (valida, mostra a prévia, espera a confirmação e abre o issue em `smarza/ng-smz`). Guia para o desenvolvedor: `docs/agente-smz-para-consumidores.md`.
- **Issues**: modelos em `.github/ISSUE_TEMPLATE/` (defeito e lacuna) com os mesmos campos do relatório, e o workflow `issue-labels.yml`, que lê o bloco `smz-report:v1` do corpo e aplica `consumer-report`, `pkg:<pacote>`, o tipo e `blocking`.
- **Gate `pnpm run check:agent-plugins`** (`scripts/check-agent-plugins.mjs`, no job `libs` do CI): os três catálogos e os três manifestos do plugin em sincronia, frontmatter das skills e do agent, links relativos.

[21.12.1] - 2026-12-09

Patch do `@ngx-smz/ui-kit` (smarza/ng-smz#164). `ui-input-number`: ao receber o foco, o texto editável (ex.: `1264,57`) é escrito direto no elemento e selecionado no mesmo ciclo, em vez de depender do `setTimeout` e da renderização do binding `[value]`, que desfazia a seleção e fazia o que o usuário digitava ser acrescentado ao valor. e2e: `e2e/forms/ui-kit-input-number-focus.spec.ts`. `core` e `layout` não mudam (peers `>=21.12.0`).

[21.12.0] - 2026-12-07

Minor dos três pacotes, que saem juntos em `21.12.0`. O catálogo de tokens (no kit) ganha a largura máxima do conteúdo da casca do `@ngx-smz/layout`; a casca passa a usar a largura inteira por padrão (mudança visível em telas a partir de 1960px, registrada no [CHANGELOG do layout](projects/ngx-smz-ui-layout/CHANGELOG.md)), e o padding do cabeçalho do diálogo do core passa a vir do tema ([CHANGELOG do core](projects/ngx-smz-ui/CHANGELOG.md)). As `peerDependencies` `@ngx-smz/*` de core e layout passam a `>=21.12.0 <22.0.0`. Catálogo: 1696 tokens de componente.

### Adicionado (`@ngx-smz/ui-kit`)

- **Largura do conteúdo do `@ngx-smz/layout`** (catálogo): `layout.content.maxWidth` (`--smz-layout-content-max-width`, padrão `none`, largura inteira). Com um valor (por exemplo `1504px`), o conteúdo das páginas fica centralizado com essa largura máxima, em qualquer largura de tela (smarza/ng-smz#159).

### Alterado (`@ngx-smz/ui-kit`)

- **`dynamicDialog.header.padding`** (catálogo): padrão `1.25rem` → `1.25rem 1.25rem 0`, e a descrição diz que o token cobre todos os lados do cabeçalho do diálogo do core. O cabeçalho já media isso no preset padrão (o `SmzDialogsService` zerava a base em linha), então nenhuma captura muda; um tema que referencia `{dynamicDialog.header.padding}` em outro token passa a receber o valor com a base 0. `dynamicDialog.footer.padding` só ganha descrição nova, que diz que ele aceita um valor só (smarza/ng-smz#160).
- **Tokens que só existem quando o app os define** (motor e catálogo, `$appDefinedOnly`): `dynamicDialog.header.padding` e `dynamicDialog.footer.padding`. Com `base.rootFontSize` ou `base.scale` próprios, o motor (runtime e `smz-theme build`) declara o padrão convertido em `--smz-dynamic-dialog-header-padding-default` e `--smz-dynamic-dialog-footer-padding-default`, e não mais na variável do token; o fallback dos usos passa por ela (`var(--smz-dynamic-dialog-header-padding, var(--smz-dynamic-dialog-header-padding-default, 1.25rem 1.25rem 0))`). Mesmos valores computados. Assim o diálogo do core distingue o token definido pelo app do padrão: com raiz de 14px, o padrão convertido vencia o `contentPadding` do builder em todos os diálogos (smarza/ng-smz#160).

### Corrigido (`@ngx-smz/ui-kit`)

- **Verificador de tema (`[smz-theme]`, desenvolvimento) acusava o app por regras da própria lib.** No relatório de seletores internos sobrescritos, uma regra deixa de ser acusada quando já lê, em alguma declaração, a variável do token que o aviso recomendaria (por exemplo `.p-datatable-tfoot > tr > td` do core, com `border-top: … var(--smz-table-footer-border-color)` e `border-bottom: 0`), e um valor vazio no CSSOM (longhand de um atalho com `var()`, como `border: 1px solid var(--smz-table-gridlines-border-color)` seguido de `border-width`) não conta como valor fixo. O critério não depende do arquivo da folha no bundle do consumidor; a mesma regra escrita pelo app com valor fixo continua sendo acusada. As regras da casca repetidas sob `[data-smz-gallery-layout-stage]` (`gallery-stage.scss` do layout) entram na lista de regras da lib (smarza/ng-smz#161).

### Demos, CI e tooling

- `projects/demos/tailwind.config.js` deixa os `*.spec.ts` fora do `content`: os testes do CLI citam `bg-surface-a`, `border-surface-d` e `text-text-color` como dado, e o Tailwind do demos gerava esses utilitários, que o verificador acusava (smarza/ng-smz#161).
- Galeria: cenas `smz-dialogs/header-token` e `smz-dialogs/root-font-14`; teste `e2e/dialogs/dialog-header-padding-token.spec.ts`, com raiz de 14px sem o token e com ele (smarza/ng-smz#160).
- Galeria: cena `layout-shell/content-max-width`; teste `e2e/layout/shell-content-max-width.spec.ts` (largura de `.layout-main` em 1959, 1960 e 2560px, com e sem o token, nos modos de menu e com `contentPadding` por rota) (smarza/ng-smz#159).

[21.11.0] - 2026-12-07

Minor dos três pacotes, que saem juntos em `21.11.0`. O kit ganha `ui-order-list`, template de item no `ui-select-button`, a variante elevada do `smzButton`, `[disabled]` no painel do acordeão e tokens novos de diálogo, abas, campo desabilitado, árvore e menu horizontal. O padrão de cada token novo reproduz a aparência atual. As `peerDependencies` `@ngx-smz/*` de core e layout passam a `>=21.11.0 <22.0.0`: o core `21.11.0` usa API do kit que só existe a partir desta versão.

### Adicionado (`@ngx-smz/ui-kit`)

- **`ui-order-list`** (`SmzOrderListComponent`), substituto do `p-orderList`: `[value]` reordenado no lugar (como no Prime) ou `[(value)]` (recebe cópia na ordem nova), `(reorder)` com `{ value, items }`, botões topo/cima/baixo/fim (`[showControls]`), `[dragdrop]` (CDK, funciona dentro de overlay), `header` ou `smzTemplate="header"`, `smzTemplate="item"` (`let-item`, `let-index="index"`), `[listStyle]`, `[disabled]`, `dataKey`, `optionLabel`, `[(selection)]` com `selectionMode` (`single`/`multiple`). Teclado: setas/Home/End movem o foco, Espaço/Enter seleciona, Alt+setas move um passo, Alt+Home/End leva ao topo/fim. Sem `dataKey` a seleção vale por posição: numa lista `string[]` com valores repetidos, selecionar um item não seleciona os iguais. As teclas só agem com o foco no item, então um campo ou botão dentro do template `item` fica com as suas; a lista que encolhe por fora continua na ordem do Tab. Funções puras exportadas: `smzOrderListMove`, `smzOrderListMoveIndex`, `smzOrderListKeyCommand`, `smzOrderListSelectedIndexes`, `smzOrderListMoveSelected`, `smzOrderListRemap`. Tokens `orderList.*` (`components.orderList` no tema), com os padrões do `pickList`: `orderList.gap`, `fontSize`, `color`, `disabled.opacity`, `list.{radius,background,borderColor}`, `header.{paddingX,paddingY,fontWeight,background,borderColor}`, `items.padding`, `item.{radius,paddingX,paddingY}`, `item.hover.background`, `item.selected.{background,color}`, `item.focus.ringColor`, `controls.gap`, `button.{height,width,radius,color,borderColor}`, `button.hover.background`, `button.focus.ringColor`, `button.disabled.opacity` (smarza/ng-smz#143).
- **`ui-select-button` com template de item**: `<ng-template smzTemplate="item" let-option>` ou `<ng-template #item let-option>`, como o `p-selectbutton`. Contexto: `$implicit` = opção, `index`, `selected`. Com template, o rótulo de `optionLabel` (ou o campo `label` da opção) vira o `aria-label` do botão; sem nenhum dos dois, o nome acessível vem do conteúdo do template (por exemplo um texto `sr-only`). Sem template, nada muda (smarza/ng-smz#156).
- **`smzButton` com a variante elevada** `[raised]` (mesmo nome do `p-button`), com o token `button.raised.shadow` (padrão: a sombra do Aura, `0 3px 1px -2px rgba(0,0,0,0.2), 0 2px 2px 0 rgba(0,0,0,0.14), 0 1px 5px 0 rgba(0,0,0,0.12)`). Só o input liga a variante: a classe legada `p-button-raised` em `styleClass` continua descartada (troque por `[raised]`). `smzResolveButtonProps` devolve `raised`, e o tipo `SmzResolvedButtonProps` ganha o campo (smarza/ng-smz#141).
- **`ui-accordion-panel` aceita `[disabled]`**: o cabeçalho ignora clique e teclado, recebe `aria-disabled="true"`, perde o `tabindex` (não recebe foco nem pelo Tab nem pelo clique) e fica esmaecido pelo token `accordion.header.disabled.opacity` (padrão `{opacity.disabled}`), sem hover. O valor do `ui-accordion` definido por código continua abrindo e fechando o painel (smarza/ng-smz#140).
- **Cabeçalho do diálogo**: `dialog.header.background` (padrão `transparent`) e `dialog.header.color` (padrão `{dialog.color}`), aplicados ao `ui-dialog` (cabeçalho padrão e `smzTemplate="headerFull"`) e à moldura do `SmzDialogService`. Os cantos de cima do cabeçalho seguem `dialog.radius` (`dialog.maximized.radius` quando maximizado). `dialog.action.hover.color` (padrão `{dialog.action.color}`): ícone dos botões maximizar e fechar sob o ponteiro. Para um cabeçalho escuro: `dialog.header.background`, `dialog.header.color`, `dialog.action.color`, `dialog.action.hover.background`, `dialog.action.hover.color` (smarza/ng-smz#142).
- **`ui-tabs`**: `tabs.list.background`, `tabs.tab.background`, `tabs.tab.hover.background` e `tabs.tab.active.background` (padrão `transparent`) e `tabs.tab.borderWidth` (padrão `2px`, espessura da linha sob a aba, que é a barra da aba ativa; substitui o `border-b-2` fixo). Um `class="bg-…"` posto no host `ui-tab-list` ou `ui-tab` como contorno deve virar `tabs.list.background` (smarza/ng-smz#146).
- **Campo desabilitado com aparência própria**: `input.disabled.background`, `input.disabled.color` e `input.disabled.borderColor` (padrão `{input.background}`, `{input.color}`, `{input.borderColor}`), em `input[smzInputText]` e `textarea[smzTextarea]`. Os outros campos têm os seus, com padrão no token normal do próprio campo (um tema que já customiza o campo não muda de aparência no estado desabilitado): `select.trigger.disabled.*`, `multiSelect.trigger.disabled.*`, `treeSelect.trigger.disabled.*` (padrão `{<campo>.trigger.background|color|borderColor}`), `inputNumber.disabled.*`, `inputMask.disabled.*`, `password.disabled.*` (padrão `{<campo>.background|color|borderColor}`), `datePicker.field.disabled.*` e `autoComplete.field.disabled.*` (padrão `{<campo>.field.background|color|borderColor}`), cada um com `background`, `color` e `borderColor`. A opacidade continua herdada de `input.disabled.opacity`. Para um campo desabilitado opaco e mais escuro em todos os campos: `input.disabled.opacity: '1'` mais os três tokens em `input.disabled` e em cada campo usado (smarza/ng-smz#148, smarza/ng-smz#150).
- **Título do cabeçalho do `smz-ui-tree`** (core): `tree.header.title.fontSize` (`1.0625rem`), `tree.header.title.fontWeight` (`700`), `tree.header.title.color` (`{color.fg.default}`) e `tree.header.title.margin` (`0.5rem`, o `m-2` que o título já declarava). Mudança visível descrita no CHANGELOG do core. O grupo `tree` passa a ser conferido também na entrada `smz-trees` da galeria (smarza/ng-smz#151).
- **Menu horizontal do `@ngx-smz/layout`** (catálogo): `layout.menu.horizontal.item.active.background` (padrão `transparent`), `layout.menu.horizontal.item.active.indicator.borderWidth` (padrão `0`) e `layout.menu.horizontal.item.active.indicator.borderColor` (padrão `{layout.menu.item.active.color}`) (smarza/ng-smz#149).

### Demos, CI e tooling

- Galeria: cenas novas `accordion/disabled`, `button/raised`, `select-button/item-template`, entrada `order-list` (`default`, `selection`, `disabled`, `no-controls`), `smz-trees/header-solid`, `smz-forms/text-button` e `layout-menu/horizontal-active-indicator`, com referências visuais novas.

[21.10.1] - 2026-12-01

### Alterado (`@ngx-smz/ui-kit`)

- **`llms.txt`** cita o `AI.md` e o `llms.txt` do `@ngx-smz/core` e do `@ngx-smz/layout`, publicados a partir da `21.10.3` do core e da `21.10.1` do layout (smarza/ng-smz#125). Sem mudança em código.


[21.10.0] - 2026-11-29

Versão estável da linha `21.10.0-next.*` (épica smarza/ng-smz#89, "Design System SMZ", validada em dois apps consumidores). Os três pacotes saem juntos em `21.10.0`; a última estável do `@ngx-smz/core` era a `21.8.2` e a do `@ngx-smz/layout`, a `21.2.1`. Para o `@ngx-smz/ui-kit` esta é a primeira versão estável: no npm só saíram as pré-releases `21.9.0-next.*` e `21.10.0-next.*`. Esta entrada resume a linha para quem atualiza; o que é do core e do layout está resumido nos CHANGELOGs deles, e o detalhe de cada pré-release continua abaixo, em "Histórico das pré-releases".

As `peerDependencies` `@ngx-smz/*` de core e layout passam a `>=21.10.0-0 <22.0.0`: aceitam a `21.10.0`, os patches e minors seguintes da linha 21 e as pré-releases `21.10.0-next.*`, e não aceitam a 22.

### Adicionado (`@ngx-smz/ui-kit`)

- **Biblioteca de componentes** sobre Angular CDK e Tailwind, que substitui o PrimeNG no core e no layout: botões, campos, select, multi-select, tree-select, date-picker, tabela em árvore, dialog, drawer, menu, popover, toast, tooltip, card, panel, splitter, file-upload, `SmzConfirmationService` e os demais. Mapa Prime para kit em `docs/mapeamento-prime-para-kit.md`.
- **Arquivo de tema**: `defineSmzTheme({ extends, primitive, semantic, components, base, density, defaults })` com referências entre tokens (`'{blue.600}'`), valores por modo e herança de preset; `provideSmzTheme(tema)` aplica na inicialização. Contrato em `docs/design-system/contrato.md` e `adr-0001-contrato-de-tema.md`.
- **Catálogo de tokens** como fonte única das três bibliotecas: 592 primitivos, 50 semânticos e 1620 tokens de componente (`<componente>.<parte>.<estado>.<propriedade>`), com os grupos do core e do layout. Publicado em `tokens/tokens.json`, `tokens/theme.schema.json` e `themes/default.css`; lista legível em `docs/design-system/catalogo.md`. O padrão de cada token reproduz o visual anterior.
- **Presets**: `smzDefaultPreset`, `smzLegacyPrimePreset` (aproxima o Lara azul do PrimeNG), `smzAthenaPreset`, `smzHephaestusPreset` e o mapa `SMZ_THEME_PRESETS`.
- **`SmzThemeService`**: `setTheme`, `patch`, `setMode`, `setDensity`, `setScale`, `setVariable` e `resolve(caminho)`. Diretiva `[smzTheme]` para tema por escopo (os overlays abertos dentro dele herdam), densidade `data-smz-density` e `base.rootFontSize` para apps com raiz diferente de 16px.
- **Props padrão pelo tema** (`defaults`): button, input, select-button, tag, badge, message, confirmação, `defaults.dialog` (botão fechar e botão Cancelar) e `defaults.form.checkbox.labelPosition`. `SMZ_COMPONENT_DEFAULTS` e `smzSetComponentDefaults` (devolve a função que desfaz).
- **Ganchos estáveis** `data-smz-part` nas partes dos componentes; as classes `p-*` e `smz-*` usadas como gancho continuam.
- **CLI `smz-theme`** publicado com o pacote: `build` (CSS do tema em build), `migrate <theme.css>` (variáveis antigas para tokens), `migrate --overrides <folha>` (seletores sobrescritos para tokens, com `tokens/migration-map.json`) e `apply` (aplica o JSON exportado pelo editor).
- **Material para agentes**: `AI.md` e `llms.txt` no pacote.
- **Avisos em desenvolvimento**: variáveis legadas, seletores internos sobrescritos pelo app e pares de contraste abaixo de AA no tema do app.
- **`ui-toast` novo**: barra de progresso, ícone por severidade, animações, `loading()`, `update()`, ação na mensagem, agrupamento de repetidas e `provideSmzToastDefaults`.
- **`smzTooltip` novo**: seta, variantes `dark`/`light`, `tooltipSeverity`, `tooltipShortcut`, `tooltipTitle`, conteúdo por `TemplateRef`, toque longo e `provideSmzTooltipDefaults`.
- `ui-menu.showBelow(event, boundary)`.

### Alterado (pode exigir ajuste no app)

- **PrimeNG removido**: `primeng`, `@primeuix/themes`, `primeflex`, `tailwindcss-primeui` e `primeicons` deixam de ser dependências. Ícones `pi pi-*` passados aos builders viram Font Awesome Free (`fa-solid fa-*`).
- **`ui-dialog`**: `smzTemplate="header"` acrescenta ações à barra padrão em vez de substituí-la; para trocar a barra inteira use `smzTemplate="headerFull"` (`21.10.0-next.9`).
- **`smzTooltip`**: o padrão de `tooltipEvent` passa de `'hover'` para `'both'` (o foco por teclado também abre). Para o comportamento antigo, `provideSmzTooltipDefaults({ tooltipEvent: 'hover' })`.
- **`ui-toast`**: sem `life`, aviso e erro ficam 6s; no máximo 5 toasts visíveis por container; mensagens repetidas viram contador (`groupDuplicates: false` desliga); sucesso e informação passam a `role="status"`.
- **Cor dos utilitários `ui-*`**: leem a cor completa por `color-mix`. `getComputedStyle` devolve `color(srgb …)` em vez de `rgb(…)`; os pixels são os mesmos.
- **Ordem dos utilitários de token**: vêm depois da escala do Tailwind. Em componente que não mescla classes (`progress-bar`), uma classe como `h-2` passada pelo app deixa de vencer; use o token (`components.progressBar.height`) ou `!h-2`.
- **Estado inválido**: select, multi-select, tree-select, checkbox, radio-button, toggle-switch, input-mask, password, auto-complete e date-picker mostram a borda de erro quando obrigatórios, sujos e inválidos.

### Corrigido

Os ids entre colchetes são os do relato do consumidor (smarza/ng-smz#101).

- **[varejo-101-precedencia] Valor por modo perdia para a raiz da camada.** Em `defineSmzTheme`, um token na raiz de `semantic`/`components` vencia o mesmo token em `dark` (ou `light`) quando a chave do modo vinha antes no objeto (medido com `table.header.sorted.color`): a ordem das chaves decidia. Agora a raiz é lida primeiro e os blocos `light`/`dark` depois, sempre: na mesma definição, o valor do modo vence naquele modo. Com `extends`, o que o filho define (na raiz ou em um modo) sobrescreve o pai nos modos em que vale. Os presets e o CSS gerado (`themes/default.css`, `tokens/*`) não mudam.
- **[varejo-101-escopo-claro] `[smzTheme]` com `smzThemeMode="light"` em app escuro ficava escuro.** O CSS do escopo só redeclarava o que o tema mudava, e o resto (`--smz-fg`, `--smz-color-surface-1`…) chegava da raiz no modo do app. Com `smzThemeMode`, o escopo passa a declarar, em um bloco só, os valores daquele modo: toda variável que muda entre os modos (canais e aliases), o que o tema muda e o que depende delas; vale nos dois sentidos (escopo claro em app escuro e escuro em app claro). Uma definição parcial sem `extends` parte do tema do app (`SmzThemeService.theme()`). Sem `smzThemeMode`, nada muda. `smzThemeToCss` ganha a opção `mode` (com `scope`). Cena nova `card` › `theme-scope` na galeria.

### Depreciado

- `SMZ_SOLID_TONE` e `SMZ_SOFT_TONE`: badge, tag e message têm tokens próprios por severidade.
- Variáveis em canais RGB das cores semânticas (`--smz-color-primary: 37 99 235`): continuam aceitas como alias na linha 21.x.

### Demos, CI e tooling

- **Galeria de referência** em `/design-system/gallery` no demos, regressão visual por cena em claro e escuro (`e2e/design-system/`), teste de efeito por token e capturas por preset.
- **Gates**: `check:design-tokens` (valores de estilo fixos em zero nas três bibliotecas), `check:component-tokens`, `check:design-tokens-generated`, `check:primeng` e `check:legacy-grid`.
- **CI**: `ci.yml` em todo PR, e2e em 4 shards em `ubuntu-24.04`, `publish.yml` (push em `staging` publica em `next`, push em `main` publica em `latest`).
- Editor de tema ligado no demos e no athena; `athena` e `hephaestus` migrados para `<app-layout>` e arquivo de tema.
- Workspace limpo antes do release (ng-smz#59): saem as bibliotecas `@ngx-smz/ui-spec*` e os apps que não eram usados.
- Merge do `main` na linha 21.10: as correções publicadas lá (core `21.8.1`, `21.8.2` e layout `21.2.1`) já estavam nesta linha; o runner `ubuntu-24.04` do e2e também.

### Como atualizar

1. Instale os três pacotes na mesma versão: `npm i @ngx-smz/ui-kit@21.10.0 @ngx-smz/core@21.10.0 @ngx-smz/layout@21.10.0`, mais `@angular/cdk` e `@fortawesome/fontawesome-free`. Remova `providePrimeNG`, `primeng`, `@primeuix/themes`, `primeflex`, `tailwindcss-primeui` e `primeicons`.
2. Em `angular.json` → `styles`: `node_modules/@ngx-smz/ui-kit/themes/default.css` e `@angular/cdk/overlay-prebuilt.css`. No `tailwind.config.js`: `presets: [require('@ngx-smz/ui-kit/tailwind.preset.js')]` e o `tailwind.content.js` do kit; tire o plugin `tailwindcss-primeui`.
3. Converta o tema antigo: `npx smz-theme migrate <theme.css> --out app.theme.ts`; para as folhas que sobrescrevem seletores, `npx smz-theme migrate --overrides <folha.scss>`. Aplique com `SmzUiBuilder.setTheme(tema)` ou `provideSmzTheme(tema)`.
4. Grid legado: `node node_modules/@ngx-smz/core/scripts/migrate-grid.mjs` e `docs/migracao-grid-legado.md`.
5. Casca: troque os layouts `athena`, `new-athena` e `hephaestus` por `<app-layout>` seguindo `docs/design-system/migracao-layout.md`.
6. Para agentes de código: `node_modules/@ngx-smz/ui-kit/AI.md` (fonte em `projects/ngx-smz-ui-kit/AI.md`).

### Histórico das pré-releases

As entradas abaixo são as pré-releases que compõem a `21.10.0`, da mais nova para a mais antiga.

### 21.10.0-next.38 — painéis do menu dentro da viewport (smarza/ng-smz#101, épica ng-smz#89)

Os três pacotes sobem para `21.10.0-next.38`. O painel de um grupo do menu horizontal e o do menu slim ficam dentro da viewport (`varejo-101-submenu-borda`, no [CHANGELOG do layout](projects/ngx-smz-ui-layout/CHANGELOG.md)); sem token novo, sem mudança no catálogo do `@ngx-smz/ui-kit` e no core. Testes novos em `e2e/layout/shell-horizontal-overflow.spec.ts`; nenhuma captura muda.

### 21.10.0-next.37 — fundo da página de login pronta (smarza/ng-smz#101, épica ng-smz#89)

Os três pacotes sobem para `21.10.0-next.37`. A página de login pronta do core passa a seguir `login.page.background` quando o app configura o token (`varejo-101-pares-e-login`, no [CHANGELOG do core](projects/ngx-smz-ui/CHANGELOG.md)); sem token novo e sem mudança de padrão no catálogo (no `@ngx-smz/ui-kit` só o comentário de `catalog/components/login.ts`).

### 21.10.0-next.36 — menu horizontal, raiz do documento, topbar e menu do `MenuHelperService` (smarza/ng-smz#101, épica ng-smz#89)

Os três pacotes sobem para `21.10.0-next.36`. Relato do segundo app consumidor (layout `new-athena` com menu horizontal, oito grupos na raiz, `html` em 14px). As correções da casca (`varejo-101-menu-horizontal`, `varejo-101-raiz-14px`, `varejo-101-topbar`, `varejo-101-tipografia`) e a altura da área de conteúdo (`varejo-101-altura-conteudo`, `.layout-main` com `flex: 1 1 0`) estão no [CHANGELOG do layout](projects/ngx-smz-ui-layout/CHANGELOG.md); a do `MenuHelperService.bindNavigationMenuToSidebar` (`varejo-101-doc-sidebar`) e a tipagem de `SmzFormGroupBuilder` e `showPersistentDialog`, no [CHANGELOG do core](projects/ngx-smz-ui/CHANGELOG.md).

### Adicionado

`@ngx-smz/ui-kit` (catálogo; padrão = o visual de hoje):

- [varejo-101-menu-horizontal] `layout.sidebar.horizontal.paddingX` (`2rem`), `layout.sidebar.horizontal.shadow` (`none`), `layout.menu.horizontal.gap` (`0.5rem`), `layout.menu.horizontal.item.paddingX` (`1rem`), `layout.menu.horizontal.item.paddingY` (`0.75rem`), `layout.menu.horizontal.item.open.color` (`{layout.menu.item.color}`) e `layout.menu.horizontal.submenu.minWidth` (`15rem`).
- [varejo-101-raiz-14px] `layout.root.fontSize` (`{text.md}`), lido por `html`. Campo novo `$unscaled` na definição de token (`token.models.ts`): a dimensão não passa pela conversão de `base.rootFontSize` e `base.scale` em `smzThemeToCss` (o valor do tema sai como está; o padrão, uma referência a `text.md`, segue a conversão do semântico). Specs novas em `theme-engine.spec.ts`.
- [varejo-101-tipografia] `layout.paragraph.lineHeight` e `layout.heading.lineHeight` (`{text.leading}`).
- [varejo-101-topbar] `layout.topbar.brand.logo.maxHeight` (`2.25rem`), `layout.topbar.brand.logo.minHeight` (`2rem`), `layout.topbar.profile.icon.fontSize` (`{layout.topbar.action.icon.fontSize}`) e `layout.topbar.avatar.size` (`2rem`). Propriedade nova `minHeight` em `SMZ_COMPONENT_PROPERTIES` (utilitário `min-h-ui-<nome>-min`).

Cenas novas: `layout-menu-horizontal-overflow`, `layout-menu-horizontal-open-root`, `layout-shell-content-root`, `layout-topbar-profile-caret` (capturas win32 novas; as linux faltam, a gravar pelo workflow "E2E Demos (Playwright)" com `update_baselines`). Testes novos `e2e/layout/shell-horizontal-overflow.spec.ts` e `e2e/layout/shell-content-height.spec.ts`. Capturas regravadas de propósito pela contagem do catálogo (1606 para 1620 tokens de componente), nos modos claro e escuro: `smz-theme-editor`, `-saved`, `-tokens-color`, `-tokens-radius`, `-tokens-shadow`, `-tokens-duration` (win32 regravadas; as linux foram apagadas e precisam ser gravadas pelo workflow). Nenhuma outra captura muda.

### 21.10.0-next.35 — loader da casca durante as requisições (smarza/ng-smz#101, épica ng-smz#89)

Os três pacotes sobem para `21.10.0-next.35`. A correção (m10-f16: com `.withLoader()`, o loader da casca segue o carregamento global do core, as fontes do `LayoutLoaderService` somam e, depois da carga inicial, o fundo é translúcido) está no [CHANGELOG do layout](projects/ngx-smz-ui-layout/CHANGELOG.md); o core só acompanha a versão.

### Adicionado

`@ngx-smz/ui-kit` (catálogo):

- [m10-f16] `layout.preloader.overlay.background` (padrão `rgb(0 0 0 / 0.5)`): fundo do loader da casca depois da carga inicial (carregamento global ou `show()`). `layout.preloader.background` continua sendo o da carga inicial, sem mudança.

Cenas novas: `layout-shell-loader-sources`, `layout-shell-loader-overlay` (capturas win32 novas; as linux faltam, a gravar pelo workflow "E2E Demos (Playwright)" com `update_baselines`). Capturas regravadas de propósito pela contagem do catálogo (1605 para 1606 tokens de componente), só no modo claro: `smz-theme-editor`, `-saved`, `-tokens-color`, `-tokens-radius`, `-tokens-shadow`, `-tokens-duration` (win32 regravadas; as linux também mudam e precisam ser regravadas pelo workflow). Nenhuma outra captura muda.

### 21.10.0-next.34 — checkbox do formulário e tokens que o app consumidor ainda pedia (smarza/ng-smz#101, épica ng-smz#89)

Os três pacotes sobem para `21.10.0-next.34`. Os ids entre colchetes são os do relato do consumidor. O checkbox do formulário (f13) e o aviso de lista vazia (f14) estão no [CHANGELOG do core](projects/ngx-smz-ui/CHANGELOG.md): o padrão do checkbox de `next.32` e `next.33` (nome em cima) volta a ser o nome ao lado da caixa, com `defaults.form.checkbox.labelPosition` no tema.

### Adicionado

`@ngx-smz/ui-kit` (padrão = o valor de hoje):

- [f14] `button.sm|md|lg.iconOnly.rounded.height` (padrão `{button.<tamanho>.iconOnly.height}`): a altura do botão arredondado só com ícone, separada da do quadrado (o botão redondo do legado era mais baixo). `iconOnly.height` passa a valer só para o quadrado; a largura dos dois continua em `iconOnly.width`. Cena nova `icon-only-rounded` na entrada `button`.
- [f13] `defaults.form.checkbox.labelPosition` entra na tabela de `defaults` do `AI.md`, de `docs/design-system/contrato.md` e nas receitas 32 a 34 de `docs/design-system/receitas.md`.

Cenas novas: `button-icon-only-rounded`, `smz-data-info-title`. Capturas regravadas de propósito (win32 regravadas; linux apagadas, a regravar pelo workflow "E2E Demos (Playwright)" com `update_baselines`): `smz-forms` e `smz-forms-checkbox-label` (padrão do checkbox, f13); `smz-theme-editor`, `-saved`, `-tokens-color`, `-tokens-radius`, `-tokens-shadow`, `-tokens-duration` (contagem do catálogo: 1600 para 1605 tokens de componente); `e2e/layout` `forms-6-*` e a geometria `page-forms-*` (checkbox da página `/forms`). Nenhuma outra captura muda; `dataInfo.*` e `iconOnly.rounded.height` reproduzem o visual de hoje.

### 21.10.0-next.33 — casca comparada com as telas do `new-athena` no app consumidor (smarza/ng-smz#101, épica ng-smz#89)

Os três pacotes sobem para `21.10.0-next.33`. As correções da casca (grupo ativo do menu horizontal, gaveta abaixo da topbar, botão "⋮" sem itens, popup do perfil abaixo da topbar) estão no [CHANGELOG do layout](projects/ngx-smz-ui-layout/CHANGELOG.md); o core só acompanha a versão.

### Adicionado

`@ngx-smz/ui-kit`:

- **`ui-menu.showBelow(event, boundary)`**: abre o popup alinhado na horizontal com o gatilho do evento e com o topo na borda de baixo de `boundary` (a topbar da casca usa para o menu de perfil). O clique no próprio gatilho não conta como clique fora. `show()` e `toggle()` não mudam.

Cena nova: `layout-menu-horizontal-string-links`. Teste novo: `e2e/layout/shell-consumer-regressions.spec.ts`. Nenhuma captura existente regravada.

### 21.10.0-next.32 — o que o app consumidor ainda precisava de CSS próprio (smarza/ng-smz#101, épica ng-smz#89)

Os três pacotes sobem para `21.10.0-next.32`. Os ids entre colchetes são os do relato do consumidor. O que é da casca está no [CHANGELOG do layout](projects/ngx-smz-ui-layout/CHANGELOG.md); tabela, diálogo, árvore, login, formulário e as folhas do core, no [CHANGELOG do core](projects/ngx-smz-ui/CHANGELOG.md).

### Adicionado

`@ngx-smz/ui-kit` (padrão de cada token = o valor de hoje, nenhuma captura existente muda):

- [f10] `checkbox.box.borderWidth` e `radioButton.box.borderWidth` (`1px`), `radioButton.box.checked.background` (`transparent`, fundo do círculo marcado atrás do ponto), `tree.toggler.size` (`1.5rem`) e `button.sm|md|lg.iconOnly.height` (padrão `{button.<tamanho>.height}`): a altura do botão só com ícone, inclusive o arredondado, passa a ter token próprio.
- [f12] **`smz-theme migrate --overrides`**: o mapa de seletores (`tokens/migration-map.json`, espelhado em `src/lib/theme/generated/migration-map.ts`) cobre os seletores comuns da era PrimeNG que já têm token: tabela (fundo, texto, coluna ordenada, caption, rodapé, carregamento, painel de filtro, paginador dentro da tabela), paginador, árvore (nó, seleção, seta, busca), checkbox e radio (borda, espessura, marcado), botão (tamanhos, só ícone, arredondado, severidades, hover das variantes), diálogo (texto, borda, rodapé, ações) e campo (altura, fonte, placeholder, inválido, desabilitado). De 124 para 208 entradas.

### Corrigido

- [f12] **Tabela listrada**: `.p-datatable-striped .p-datatable-tbody > tr:nth-child(2n)` (e `even`) sugere `table.row.even.background`, e `2n+1`/`odd` sugere `table.row.odd.background`. Antes as duas regras caíam em `table.row.background`, o que pintava todas as linhas.
- [f12] **`smz-theme migrate <theme.css>`**: quando uma variável legada (por exemplo `--surface-hover`) e uma `--smz-*` (`--smz-color-surface-3`) dão no mesmo token, vale a `--smz-*` em qualquer ordem; a legada aparece no relatório como ignorada (`report.ignoredLegacy`, aviso `... ignorada ...` no CLI), não como convertida. Antes valia a última do arquivo.
- [f6a] **`ui-tree` com `scrollHeight="flex"`**: o host passa a ocupar a altura do contêiner (`h-full`), e a lista rola por dentro. Antes a raiz tinha `h-full` mas o host não, e uma árvore longa empurrava a página.
- [f6d] **`ui-listbox` com `listStyle`**: a altura informada (`{ height: '200px' }`) vale. A lista era `flex-1` (base zero) e ignorava `height` dentro do cartão sem altura; agora é `flex-auto`. `max-height` continua igual.

### Capturas regravadas de propósito

- `smz-tree-with-details` (claro e escuro): borda dos painéis com o novo padrão de `treeWithDetails.panel.borderColor` (ver o CHANGELOG do core).
- `smz-forms` (padrão, claro e escuro): o nome do checkbox aparece uma vez (ver o CHANGELOG do core).
- `smz-theme-editor`, `-saved`, `-tokens-color`, `-tokens-radius`, `-tokens-shadow`, `-tokens-duration` e `-tokens-search` (claro e escuro): só a contagem de tokens da árvore e da busca, que subiu com os tokens novos. A cena imprime o tamanho do catálogo; não houve como fixar a contagem sem trocar a árvore inteira da cena por dados de exemplo.
- `e2e/layout` na página `/forms`: `forms-4` (1200, 992, 576) e `forms-6` (375, 768) e a geometria `page-forms` nas cinco larguras. O checkbox com `useLabel('Label Text')` passa a mostrar esse texto (antes repetia o nome) e as listas (`input-list`) passam a ter a altura configurada, `200px`, que o `ui-listbox` ignorava.

Cenas novas: `layout-shell-content-body`, `layout-topbar-page-title`, `layout-footer-background-padding`, `smz-tables-row-menu-small`, `smz-trees-fill-height`, `smz-forms-checkbox-label`.

### 21.10.0-next.31 — correções da validação no app consumidor (smarza/ng-smz#101, épica ng-smz#89)

Os três pacotes sobem para `21.10.0-next.31`. As correções da casca estão no [CHANGELOG do layout](projects/ngx-smz-ui-layout/CHANGELOG.md).

### Corrigido

`@ngx-smz/ui-kit` (relato da validação no app consumidor, smarza/ng-smz#101):

- **`smz-theme migrate <theme.css>`** aceita lista de seletores e raízes com `html` (`html:root, html:root.app-dark, html:root.dark, html:root[data-smz-mode='dark']`). Cada seletor da lista é classificado como raiz clara ou escura; um bloco que cobre os dois modos gera os valores fora de `light`/`dark`, válidos nos dois. Antes o bloco era ignorado inteiro (0 valores convertidos). Um valor igual em um bloco claro e em um escuro também sai uma vez fora dos modos. `:root` sozinho continua indo para o modo claro, e uma lista com um seletor que não é raiz (`.painel`) continua ignorada.

Capturas da galeria regravadas de propósito: `date-picker` (seis cenas) e `smz-tables-column-filter`, em claro e escuro. Os textos passaram de inglês para português porque o core agora inicializa os textos do kit sozinho; o demos nunca chamava essa inicialização, então as referências antigas registravam o problema.


### 21.10.0-next.30 — Design System: documentação do contrato, material para agentes, CLI de migração e editor de tema (ng-smz#100, épica ng-smz#89)

Os três pacotes sobem para `21.10.0-next.30`. O editor de tema e o modo de usuário final estão no [CHANGELOG do core](projects/ngx-smz-ui/CHANGELOG.md); o botão da topbar, no [CHANGELOG do layout](projects/ngx-smz-ui-layout/CHANGELOG.md).

`@ngx-smz/ui-kit`:

- **Documentação do contrato de tema** em `docs/design-system/`: `contrato.md`, `receitas.md`, `versionamento-tokens.md` e `catalogo.md` (gerado do catálogo por `build:design-tokens` e conferido por `check:design-tokens-generated`).
- **Material para agentes publicado com o pacote**: `AI.md` e `llms.txt`, ao lado de `tokens/`.
- **CLI `smz-theme`**: comandos `migrate` (variáveis legadas para tokens, com `tokens/migration-map.json`), `migrate --overrides` e `apply` (aplica em um arquivo de tema o JSON exportado pelo editor, incluindo `density` e `base.scale`). `apply` descarta comentários do objeto do tema e recusa arquivo de tema que usa variável importada. Corrigido o `smz-theme build` com `extends` de um preset.
- **Avisos em desenvolvimento**: relatório de variáveis legadas e de seletores internos sobrescritos pelo app, e aviso de contraste abaixo de AA no tema do app.
- **Catálogo**: grupo novo `themeEditor.*` (tokens do painel do editor). 1576 tokens de componente.
- **`defaults.dialog`** no arquivo de tema: `closeButtonVariant` (`'text'`, padrão, ou `'outlined'`) define a aparência do botão fechar do `ui-dialog` e da moldura do `SmzDialogService`; a borda da variante `outlined` lê `dialog.header.borderColor` (nenhum token novo). `cancelButtonVariant` (padrão `'outlined'`) e `cancelButtonSeverity` valem para o botão Cancelar dos diálogos do core (ver o CHANGELOG do core). Tipos e funções novos: `SmzDialogDefaults`, `SMZ_DIALOG_DEFAULTS`, `smzResolveDialogCloseButtonVariant`, `smzDialogCloseButtonClass`, `smzResolveDialogCancelButton`. Os padrões reproduzem o visual anterior.
- `smzSetComponentDefaults` passa a devolver uma função que desfaz a chamada (antes devolvia `void`).

Demos, apps de vitrine e testes:

- Editor de tema ligado no demos (botão dentro do painel de tema do cabeçalho) e no athena (botão da topbar). Página `/appearance` no demos para o modo de usuário final.
- `e2e/theme-editor/`: criar um tema do zero, exportar, reimportar, rascunho que sobrevive ao recarregar, importação recusada, gravação sem a File System Access API e modo de usuário final.
- Entrada `smz-theme-editor` na galeria de referência, com 16 cenas. Nenhuma captura existente mudou.
- Cenas novas na galeria: `close-outlined` na entrada `dialog` e `cancel-theme` na entrada `smz-dialogs`. O demos deixou de definir `builtInButtons.cancelClass`, para o botão Cancelar seguir o tema.

### 21.10.0-next.29 — Design System: casca do layout em tokens, paridade com os layouts antigos e presets (ng-smz#99, épica ng-smz#89)

Os três pacotes sobem para `21.10.0-next.29`. O detalhe da casca está no [CHANGELOG do layout](projects/ngx-smz-ui-layout/CHANGELOG.md) e o guia para quem usa os layouts antigos em [`docs/design-system/migracao-layout.md`](docs/design-system/migracao-layout.md).

`@ngx-smz/ui-kit`:

- **Presets do arquivo de tema**: `smzDefaultPreset`, `smzLegacyPrimePreset` (aproxima o tema Lara azul do PrimeNG usado com `ngx-smz-ui@17`), `smzAthenaPreset`, `smzHephaestusPreset` e o mapa `SMZ_THEME_PRESETS`. Um app usa um preset direto ou parte dele com `defineSmzTheme({ extends: … })`. Os pares de texto e fundo declarados no catálogo são testados em AA nos quatro, em claro e escuro. Ficam abaixo de AA, listados no teste: o verde de sucesso com texto branco (3,30:1, herdado do visual atual, decisão pendente) e o azul do `legacyPrime` com texto branco no modo claro (3,68:1, como no tema original do PrimeNG).
- **Catálogo**: 1477 tokens de componente (grupos novos `layout`, `layoutErrors` e `configurator`) e 592 primitivos (209 tons novos das paletas que o configurador oferece).

Demos, apps de vitrine e testes:

- **Seletor de preset no demos**, dentro do painel de tema do cabeçalho. Sem escolha gravada o demos renderiza como antes.
- **Apps `athena` e `hephaestus` migrados** para `<app-layout>` e para arquivo de tema; saem `theme.css`, `legacy-layout.scss` e as folhas `_custom-*.scss` que sobrescreviam seletores internos.
- **Galeria**: 22 cenas novas da casca (modos de menu, slots, perfil, notificações, rodapé, loader, layout por rota, assistência, conteúdo, configurador) e capturas de três presets em cinco cenas (`e2e/design-system/preset-visual.spec.ts`). Nenhuma captura existente mudou.
- **Gate de valores de estilo fixos em zero nas três bibliotecas.**
- O job que regrava as referências visuais no CI passa a ter 60 minutos; a galeria espera um pouco mais antes de se declarar pronta para a captura.

### 21.10.0-next.28 — Design System: módulos do core em tokens de componente (ng-smz#98, épica ng-smz#89)

Os três pacotes sobem para `21.10.0-next.28`. Os módulos com interface do `@ngx-smz/core` passam a ler tokens do arquivo de tema; o detalhe por módulo está no [CHANGELOG do core](projects/ngx-smz-ui/CHANGELOG.md).

`@ngx-smz/ui-kit`:

- **Catálogo**: 1369 tokens de componente (eram 1027), com os grupos do core: `table`, `easyTable`, `treeWithDetails`, `dynamicDialog`, `form`, `exportDialog`, `dock`, `messages`, `notifications`, `faqs`, `cardList`, `document`, `eventTimeline`, `infoDate`, `svg`, `access`, `comments`, `chart`, `gauge` e `login`.
- **Paletas de gráfico** viram primitivos `chart.<paleta>.<n>` (63 paletas), lidas em tempo de execução por `SmzThemeService.resolve(caminho)`.
- **Tokens lidos em folha de estilo**: o CSS do core usa `var(--smz-<token>, <padrão>)`; o padrão é copiado do catálogo por `scripts/sync-token-css.mjs` e conferido por `check:design-tokens-generated`.

Demos:

- O arquivo de tema do demos (`app.theme.ts`) ganha a primeira sobrescrita de token de componente: `notifications.bell.color`. O sino lia `--text-color-secondary`, que o demos nunca definiu, e por isso herdava a cor do texto; o padrão do token é a cor atenuada, como nos apps que usam a casca do layout.

Tooling e testes:

- **Gate de valores de estilo fixos** (`check:design-tokens`): o core chega a zero, como o kit. Ficam fora da contagem os layouts legados e as folhas que só eles usam (congelados e depreciados), a reserva de um token dentro de `var(--smz-…, reserva)`, código comentado, `@font-face` e declarações que só zeram uma propriedade. Espaçamento e tamanho escritos em CSS (`padding`, `margin`, `width`…) passam a seguir a mesma regra dos utilitários de espaçamento do Tailwind: aparecem no relatório e não contam como dívida. As exceções restantes (`!important` funcional, contorno de depuração) estão listadas com o motivo em `scripts/design-system-inventory.mjs`.
- `check:component-tokens` confere as três libs e aceita token lido por `var()`.
- **Efeito por token**: o teste passa a ler pseudo-elementos (`::before`, `::after`) e duração de transição definida em CSS.
- **Tolerância da regressão visual da galeria**: a comparação usava o padrão do Playwright (0,2 por pixel), que deixa passar troca real de cor. Agora usa 0,02 por pixel e até 16 pixels por captura (com zero, a pilha de toasts falha de vez em quando por 5 pixels de antialiasing). Medido com a tolerância antiga zerada, o que já estava publicado na `next.27` não era idêntico pixel a pixel: a tinta de severidade do toast difere em até 3 níveis de cor por canal (em 255) e o filtro aberto do select e do multi-select em até 2. São diferenças de arredondamento, invisíveis a olho.

Capturas da galeria regravadas de propósito nesta versão (o resto continua sem diferença):

- `smz-tables` (claro e escuro): a linha selecionada agora aparece destacada e a tabela `extra-small` fica de fato menor (ver "Corrigido" no core).
- `smz-comments` (claro e escuro): a página mostrava "indisponível" porque lia o estado no lugar errado; agora mostra a conversa.
- Página `/comments` do demos (captura e geometria, nas cinco larguras): os comentários passam a aparecer (ver "Corrigido" no core).
- `smz-cards` e `smz-timeline` (escuro): legenda e divisor ignoravam o modo escuro.
- `login` e `smz-ui-guides` (claro e escuro): o cartão do login e os marcadores de passo do guia eram transparentes em apps que não definem as variáveis legadas `--surface-overlay` e `--surface-ground`; agora leem as superfícies do tema.

### 21.10.0-next.27 — Design System: todos os componentes do ui-kit em tokens de componente (ng-smz#97, épica ng-smz#89)

Os três pacotes sobem para `21.10.0-next.27`. Cada parte e estado de cada componente do kit passa a ter token próprio no arquivo de tema. **Sem mudança visual**, fora as correções listadas em "Corrigido": as capturas de tela existentes da galeria continuam idênticas, pixel a pixel.

`@ngx-smz/ui-kit`:

- **Tokens de componente**: mais de mil tokens em 45 componentes (`button.solid.primary.hover.background`, `select.option.selected.background`, `dialog.header.paddingX`…), com descrição, no catálogo, nos tipos do arquivo de tema e no `tokens/tokens.json`. No tema: `components: { button: { radius: '9999px' }, select: { option: { selected: { background: '{color.success.default}' } } } }`.
- **O preset não declara variável de componente**: o utilitário lê `var(--smz-button-radius, var(--smz-radius-control))`. O CSS do tema só leva o que o app sobrescreve, e um semântico trocado em um escopo (`[smzTheme]`) continua valendo para os componentes dentro dele.
- **Campos herdam do `input`**: input-mask, input-number, password, auto-complete, date-picker e os gatilhos de select, multi-select e tree-select têm tokens próprios cujo padrão é o token correspondente do `input`. `input.background` ou `input.borderColor` no tema mudam todos os campos de texto; cada componente ainda pode divergir.
- **Semânticos novos**: `radius.pill` (`--smz-radius-pill`, utilitário `rounded-pill`) e `opacity.disabled` (`--smz-opacity-disabled`, utilitário `opacity-ui-disabled`).
- **Estado inválido** em select, multi-select, tree-select, checkbox, radio-button e toggle-switch: controle obrigatório, sujo e inválido mostra a borda de erro, com token próprio (`<componente>.…invalid.borderColor`).
- **Props padrão pelo tema**: button, input, select-button, tag, badge, message e o diálogo de confirmação leem `defaults` do tema (`defaults: { button: { variant: 'outlined' } }`); o input explícito continua vencendo.
- **`select-button`**: `size` aceita `sm` e `lg` além de `small` e `large`.
- **Ganchos estáveis**: as partes dos componentes levam `data-smz-part`. As classes `p-*` e `smz-*` usadas como gancho continuam.
- **Distância entre gatilho e painel** dos overlays ancorados (select, menu, popover…) virou token e é aplicada como margem no painel.
- `SMZ_SOLID_TONE` e `SMZ_SOFT_TONE` continuam exportados e estão depreciados: badge, tag e message têm os próprios tokens por severidade.

Corrigido (`@ngx-smz/ui-kit`):

- **input-mask, password, auto-complete e date-picker não mostravam a borda de inválido**: o controle do formulário é o componente, então `ng-invalid`/`ng-dirty` ficam no host e o `<input>` interno nunca casava.
- **Botão grande só com ícone** ficava com 50px de largura em apps com `important` no Tailwind: o padding só entra no botão com rótulo.
- **Input grande** (`size="lg"`) ficava sem padding horizontal (a classe usada não existia) e o **select-button grande** renderizava no tamanho médio.

Atenção ao atualizar:

- Um utilitário de token (`h-ui-progress-bar`) vem depois da escala padrão do Tailwind na folha de estilo. Em componente que não mescla classes (`progress-bar`), uma classe `h-2` passada pelo app no mesmo elemento deixa de vencer: use o token (`components.progressBar.height`) ou `!h-2`.

Workspace:

- **Galeria**: entradas para os módulos do `@ngx-smz/core` e para a casca do `@ngx-smz/layout`, gravadas antes de qualquer migração desses componentes.
- **Teste de efeito por componente**: cada token precisa alterar a renderização da entrada do próprio componente na galeria.
- **Gate `check:component-tokens`** (CI): toda classe de token usada no kit existe no catálogo e todo token tem classe em uso.
- **Gate `check:design-tokens`**: o kit fica sem valores de estilo fixos.

### 21.10.0-next.26 — Design System: arquivo de tema, catálogo de tokens e galeria de referência (ng-smz#96, épica ng-smz#89)

Os três pacotes sobem para `21.10.0-next.26`. Primeira entrega da épica do Design System: a fundação. **Sem mudança visual**: o preset padrão reproduz a aparência atual, conferida por captura de tela de cada componente em claro e escuro.

`@ngx-smz/ui-kit`:

- **Arquivo de tema**: `defineSmzTheme({ extends, primitive, semantic, components, base, density, defaults })` declara o tema do app em um objeto tipado, com referências entre tokens (`'{blue.600}'`), valores por modo (`semantic.dark`) e herança. `provideSmzTheme(tema)` o aplica na inicialização. Decisões em `docs/design-system/adr-0001-contrato-de-tema.md`.
- **Catálogo de tokens** (`src/lib/theme/catalog`) como fonte única: 68 primitivos (paletas) e 48 semânticos. Os 48 `--smz-*` existentes mantêm nome e valor. Dele são gerados (`npm run build:design-tokens`) o `themes/default.css`, o preset Tailwind, os tipos do tema e os arquivos publicados em `tokens/`: `tokens.json` (catálogo legível por máquina) e `theme.schema.json`.
- **Qualquer cor CSS no tema**: cada cor semântica ganhou a variável com a cor completa (`--smz-primary`, `--smz-surface-1`, `--smz-fg`…), que os utilitários `ui-*` passam a ler por `color-mix`. As variáveis em canais (`--smz-color-primary: 37 99 235`) continuam existindo e continuam sendo aceitas: no preset padrão a cor completa é definida a partir delas, então um `theme.css` anterior segue funcionando sem alteração. Efeito colateral para quem lê cor por `getComputedStyle` (testes, por exemplo): o navegador passa a devolver `color(srgb 0.145 0.388 0.922)` em vez de `rgb(37, 99, 235)` para as cores aplicadas pelos utilitários `ui-*`; os pixels são os mesmos.
- **`SmzThemeService`**: novos `setTheme`, `patch`, `setMode` (marca `data-smz-mode` e a classe `app-dark`), `setDensity`, `setScale` e `setVariable`. `reset()` passa a remover só o que o próprio serviço escreveu no `<html>` (antes removia todo `--smz-*` inline).
- **Densidade e escala**: `data-smz-density="compact|comfortable"` no `<html>` e `base.rootFontSize` no tema (apps com raiz diferente de 16px não precisam mais recalcular os tokens em `rem`).
- **Tema por escopo**: diretiva `[smzTheme]` aplica um tema ou sobrescrita parcial a um contêiner; os overlays do kit (select, menu, popover, tooltip, dialog, drawer) abertos a partir dele herdam o escopo.
- **Props padrão por componente**: `defaults` do tema, `SMZ_COMPONENT_DEFAULTS` e `smzSetComponentDefaults` (os componentes passam a ler na próxima entrega).
- **CLI `smz-theme build <arquivo-de-tema>`**: gera o CSS do tema em build, a partir de JSON ou de um módulo TS/JS, para ter o tema no primeiro paint.

Workspace:

- **Galeria de referência** em `/design-system/gallery` no demos (distribuída no `@ngx-smz/core`): uma página por componente do kit com variantes e estados lado a lado.
- **Regressão visual por componente** (`e2e/design-system`): uma captura por cena da galeria, em claro e escuro, com hover, foco e ativo forçados pelo protocolo do Chromium. As baselines foram gravadas antes da troca do preset e não mudaram.
- **Teste de efeito por token**: todo token do catálogo precisa alterar a renderização de alguma cena.
- **Gates**: `check:design-tokens` (a contagem de valores de estilo fixos por componente só pode descer; baseline em `scripts/design-tokens-baseline.json`) e `check:design-tokens-generated` (artefatos do catálogo em dia), ambos no CI, com os testes unitários do motor (`test:smz-ui-kit`).
- `playwright.config.ts`: as baselines visuais ficam em `__screenshots__` ao lado de cada spec. O workflow `e2e-demos` (`update_baselines`) aceita as pastas a regerar e guarda os browsers do Playwright em cache.

### e2e — screenshots de layout sem o menu lateral (ng-smz#94)

Sem mudança nos pacotes. `e2e/layout/grid-visual.spec.ts` esconde o conteúdo do menu lateral do demos nos screenshots de página e de dialog: cada página nova de demo mudava os baselines de todas as outras. Screenshots win32 regerados (estavam defasados desde 17/10); os de Linux pelo workflow `e2e-demos` (`update_baselines`). Geometria win32 mantida (regerar esvaziaria os baselines, porque a captura descobre os elementos pelas classes do grid legado).

### 21.10.0-next.25 — novo `ui-toast`: barra de progresso, ícone por severidade e animações (ng-smz#85)

Os três pacotes sobem para `21.10.0-next.25`. `@ngx-smz/ui-kit`, `ui-toast` / `SmzMessageService`:

- **Visual**: ícone padrão por severidade (SVG inline em círculo na cor da severidade; `message.icon` continua sobrescrevendo), título em `font-semibold`, detalhe em `text-ui-fg-muted`, largura `w-96`, sombra mais marcada. Sai a faixa lateral `border-l-4`; a severidade fica no ícone, na barra e numa tinta leve sobre fundo opaco.
- **Barra de progresso** de 3px na cor da severidade, por padrão em todo toast com tempo de vida. Barra e fechamento são a mesma animação (Web Animations API): pausar é pausar a animação e o toast fecha quando ela termina, então nunca dessincronizam. Pausa com o mouse ou o foco em qualquer toast da pilha (a pilha inteira espera) e com a aba em segundo plano. `sticky` não tem barra. Com `showProgress: false` a barra fica invisível e continua sendo o relógio.
- **Animação**: entrada deslizando do lado do container, saída com fade + leve escala e colapso da altura. Com `prefers-reduced-motion` só fade; a barra continua.
- **Novo na mensagem**: `showProgress`, `pauseOnHover`, `action: { label, callback, closeOnClick? }`, `group`. **Novo no serviço**: `loading(msg)` (handle com `success`/`error`/`update`/`close`, troca o spinner pelo resultado no mesmo toast) e `update(id, changes)`. Mensagem idêntica a uma ainda visível reinicia o tempo e mostra um contador (`×3`).
- **Novo no container**: inputs `showProgress`, `pauseOnHover`, `maxVisible` (padrão 5; as excedentes entram quando abrir espaço) e `lifeBySeverity`. Arrastar para o lado dispensa o toast em telas de toque. `Esc` com foco no toast fecha.
- **Acessibilidade**: `success`/`info`/`secondary`/`contrast` usam `role="status"` + `aria-live="polite"`; `warn`/`error` seguem `role="alert"`. Barra com `aria-hidden`.
- **Padrões globais**: `provideSmzToastDefaults({ showProgress, pauseOnHover, maxVisible, life, lifeBySeverity, groupDuplicates })` (token `SMZ_TOAST_DEFAULTS`) ou `smzSetToastDefaults(...)`.
- **Mudanças de comportamento padrão**: sem `life` na mensagem nem no container, aviso e erro ficam 6s (antes 3s); no máximo 5 toasts visíveis por container; repetidas viram contador (desligue com `groupDuplicates: false` ou `group: false` na mensagem); o input `life` do `ui-toast` não tem mais valor inicial (`undefined` = padrão global de 3s).
- **Contraste** (texto sobre o fundo do card, medido no e2e, mínimo AA 4.5:1): título `ui-fg` e detalhe `ui-fg-muted` passam nas 6 severidades em tema claro e escuro.

Decisão de implementação: a proposta falava em animação CSS + `animationend`; foi usada a Web Animations API porque resets globais de `prefers-reduced-motion` (`animation-duration: 0.01ms !important`) fechariam o toast na hora. Sem `Element.animate` (SSR, testes) cai para `setTimeout`.

`@ngx-smz/core`: padrões expostos em `rbkUtils.toastConfig` / `SmzUiBuilder.setToastDefaults`, `ToastService.loading`, código morto de progresso removido (detalhes em `projects/ngx-smz-ui/CHANGELOG.md`). Demo `/toast` com progresso ligado/desligado, sticky, ação, carregamento, repetidas, pilha e as 7 posições; e2e `e2e/toast/toast-demo.spec.ts`.

### 21.10.0-next.24 — novo `smzTooltip`: seta, animação, conteúdo rico e atalhos (ng-smz#88)

Os três pacotes sobem para `21.10.0-next.24`. `@ngx-smz/ui-kit`, `smzTooltip`:

- **Visual**: seta que aponta para o host e acompanha o lado real quando o CDK inverte a posição; texto em `text-ui-sm`, `px-2.5 py-1.5`, largura máxima de 280px; animação de 120ms (fade + 4px), desligada com `prefers-reduced-motion`. Variantes `tooltipVariant="dark"` (padrão) e `"light"`; `tooltipSeverity` (`primary`, `secondary`, `success`, `warning`, `danger` e os nomes antigos). Contraste texto/fundo ≥ 4.5:1 em tema claro e escuro (`success` usa o tom `-hover`, porque branco sobre o tom base dá 3.3:1).
- **Conteúdo**: `tooltipShortcut="Ctrl+S"` (teclas em chips), `tooltipTitle` (título + descrição) e `smzTooltip` aceitando `TemplateRef`.
- **Comportamento**: aquecimento (com um tooltip aberto, ou fechado há menos de 500ms, o próximo abre na hora e sem animação); um tooltip por vez; o mouse pode entrar no tooltip sem fechá-lo (WCAG 1.4.13); `tooltipOnOverflow` (só mostra se o host está truncado); toque longo (~450ms) abre e tocar fora fecha; posições `top-start`, `top-end`, `bottom-start`, `bottom-end`; `Esc` fecha também quando o foco não está no host; durante a rolagem o tooltip acompanha o host e só fecha quando ele sai da vista (antes qualquer rolagem fechava, inclusive a provocada pelo próprio foco).
- **Acessibilidade**: `id` no tooltip e `aria-describedby` no host enquanto aberto.
- **Mudança de comportamento padrão**: `tooltipEvent` passa de `'hover'` para `'both'`. O foco só abre com `:focus-visible` (teclado) e sem atraso; clique de mouse não abre. Quem quiser o comportamento antigo usa `tooltipEvent="hover"` ou `provideSmzTooltipDefaults({ tooltipEvent: 'hover' })`.
- **Corrigido**: `tooltipStyleClass` (input e `tooltipOptions`) era aceito mas nunca aplicado.
- **Padrões globais**: `provideSmzTooltipDefaults({ variant, arrow, showDelay, hideDelay, warmupWindow, tooltipEvent, position })` (token `SMZ_TOOLTIP_DEFAULTS`) ou `smzSetTooltipDefaults(...)`; no core, `SmzUiBuilder.setTooltipDefaults(...)`.
- Tooltip em botão desabilitado: wrapper com `tabindex="0"` e `pointer-events-none` no botão (o navegador não entrega hover sobre `disabled`).

Demo `/tooltip`; e2e `e2e/tooltip/tooltip-demo.spec.ts` (pasta `tooltip` adicionada ao `testMatch` do Playwright).

### 21.10.0-next.23 — `customBehavior` volta a rodar quando o linked dropdown recebe opções (ng-smz#86)

Os três pacotes sobem para `21.10.0-next.23`. `@ngx-smz/core`: linked dropdown com `defaultValue: undefined` volta a ser limpo quando o pai muda, o que dispara o `statusChanges` do formulário e o `customBehavior` logo depois da carga, como na 17 (detalhes em `projects/ngx-smz-ui/CHANGELOG.md`). Demo `forms#linked-dropdown-custom-behavior`; e2e `e2e/forms/smz-form-linked-dropdown-custom-behavior.spec.ts`; unit `smz-forms-dropdown.service.spec.ts`.

### 21.10.0-next.22 — painel do `ui-select` com a largura do campo (ng-smz#87)

Os três pacotes sobem para `21.10.0-next.22`. `@ngx-smz/ui-kit`: o painel suspenso do `ui-select`, `ui-multi-select`, `ui-auto-complete` e `ui-tree-select` volta a ocupar pelo menos a largura do campo (`min-w-full`); antes encolhia para o texto das opções, porque o `.cdk-overlay-pane` é `display: flex`. Opções mais largas que o campo continuam alargando o painel. e2e `e2e/forms/ui-kit-select-panel-width.spec.ts`.

### 21.10.0-next.21 — troca de tenant mantendo a rota atual

Os três pacotes sobem para `21.10.0-next.21`. `@ngx-smz/core`: `.allowTenantSwitching().keepRouteOnTenantSwitch()` faz a troca de tenant recarregar a página na rota atual, em vez de voltar para `authenticatedRoot` (detalhes em `projects/ngx-smz-ui/CHANGELOG.md`). Ativado no `athena`.

### 21.10.0-next.20 — controle LIST acompanha o descarte do formulário

Os três pacotes sobem para `21.10.0-next.20`. `@ngx-smz/core`: o `smz-input-list` reconstrói a lista quando o valor do controle muda por fora, por exemplo em `undoChanges()` (detalhes em `projects/ngx-smz-ui/CHANGELOG.md`). e2e `e2e/forms/smz-form-list-inline-edit.spec.ts`.

### 21.10.0-next.19 — controle LIST: botões de volta e edição inline (ng-smz#81)

Os três pacotes sobem para `21.10.0-next.19`. `@ngx-smz/core`: o `smz-input-list` volta a renderizar cabeçalho, ações da linha e rodapé, e a edição inline trata o teclado corretamente (detalhes em `projects/ngx-smz-ui/CHANGELOG.md`). `@ngx-smz/ui-kit`: o `ui-listbox` ignora Enter e setas ↑/↓ vindos de conteúdo projetado no item (inputs, botões). e2e `e2e/forms/smz-form-list-inline-edit.spec.ts`.

### 21.10.0-next.18 — pesquisa por palavras soltas na `smz-ui-table` (ng-smz#75)

Os três pacotes sobem para `21.10.0-next.18`. `@ngx-smz/core`: `setGlobalFilterMode('allWords')` e `setFilterAllWords()` (detalhes em `projects/ngx-smz-ui/CHANGELOG.md`). Demo `columns-with-filter` usa os dois; e2e `e2e/tables/table-all-words-search.spec.ts`.

### 21.10.0-next.17 — rodapé de totais, seleção por linha e ordem dos botões do dialog

Os três pacotes sobem para `21.10.0-next.17`. `@ngx-smz/core`: rodapé de totais na `smz-ui-table`, seleção única/por linha/limpeza programática e `customButtonsOrder` no builder de botões do dialog (smarza/ng-smz#65; detalhes em `projects/ngx-smz-ui/CHANGELOG.md`). Demos `footer-totals`, `footer-only`, `row-selectable`, `single-selection`, `selection-clear` (tabelas) e `custom-buttons-order` (dialogs); e2e `e2e/tables/table-footer.spec.ts`, `e2e/tables/table-selection.spec.ts` e `e2e/dialogs/dialog-custom-buttons-order.spec.ts`. Baselines visuais win32 de `/table` e das páginas de dialog regerados (novas entradas no índice lateral); os linux são regerados pelo workflow `e2e-demos` (`update_baselines`).

### 21.10.0-next.16 — contraste do `ui-toast` + demo de toasts (ng-smz#66)

Os três pacotes sobem para `21.10.0-next.16`. **Causa raiz (lib, não CSS do consumidor):** `toneClasses()` concatenava `SMZ_SOFT_TONE` (texto na cor da severidade, fundo `/10`) com `bg-ui-surface-2`; as duas utilidades de `background-color` competiam pela ordem do CSS gerado e, quando a tinta vencia, o fundo ficava translúcido sobre a página. Texto na cor da severidade sobre a tinta dava contraste de 1.91:1 (warning, claro), 2.83:1 (success, claro), 3.96:1 (danger, claro e escuro) e 4.31:1 (primary, claro), todos abaixo de AA 4.5:1. **Correção (sem mudança de API):** fundo opaco `surface-2` com a tinta como `linear-gradient` por cima, texto/ícone/botão fechar em `ui-fg`/`ui-fg-muted` (≥ 13:1 nos dois temas) e a severidade na borda e numa faixa lateral de 4px. `SMZ_SOFT_TONE` (usado por `ui-message`) não foi alterado. Nova página `toast` no demos (todos os tipos/opções do `ui-toast`, 7 posições e a API do core) e e2e `e2e/toast/toast-demo.spec.ts` (visibilidade, `role="alert"`, fundo opaco e contraste AA em tema claro e escuro).

### CI — e2e em 4 shards paralelos

O `e2e-demos.yml` passa a rodar o Playwright em 4 shards (um runner por shard, 1 worker cada). A suíte serial levava ~18 min (244 testes, 1 worker); cada shard leva ~5 min. O job de regeneração de baselines (`update_baselines`) ficou separado e sem shards. Execuções antigas do mesmo PR passam a ser canceladas.

### CI — publicação automática no npm

Novo workflow `publish.yml`: push em `staging` publica `@ngx-smz/ui-kit|core|layout` com a tag `next` e push em `main` publica com `latest`, só para versões ainda não publicadas, via npm Trusted Publishing (OIDC, sem token). Sem provenance: o npm só a aceita em repositórios públicos. Os três `package.json` ganham o campo `repository` (boa prática e requisito de provenance se o repositório virar público). Guia em `docs/publishing-prerelease.md` (opção C).

### 21.10.0-next.15 — ícone e gap no rodapé do dialog

Os três pacotes sobem para `21.10.0-next.15`. `@ngx-smz/core`: `setIcon` nos botões custom do rodapé e `--smz-dialog-footer-gap` (detalhes em `projects/ngx-smz-ui/CHANGELOG.md`). Demos `icon-buttons`/`footer-gap` e e2e `e2e/dialogs/dialog-footer-icon-gap.spec.ts`.

### 21.10.0-next.14 — fix `smz-form-group` `statusChanges.hasUnsavedChanges`

Os três pacotes sobem para `21.10.0-next.14`. `@ngx-smz/core`: `statusChanges` e `getData()` passam a reportar `hasUnsavedChanges: true` quando o formulário foi alterado (detalhes em `projects/ngx-smz-ui/CHANGELOG.md`). Novo spec vitest (`form-viewdata.spec.ts`), o demo `forms` mostra o último `hasUnsavedChanges` emitido com um botão Undo, e o e2e `e2e/forms/smz-form-group-status-changes.spec.ts` cobre editar → `true` e `undoChanges()` → `false`.

### Workspace — limpeza antes do release 21.10.0 (ng-smz#59)

O repositório passa a conter só o que é usado: as libs `@ngx-smz/ui-kit`, `@ngx-smz/core` e `@ngx-smz/layout`, o app `demos` (showcase, GitHub Pages e alvo do e2e) e os apps de tema `athena` e `hephaestus`. Removidos: as libs `@ngx-smz/ui-spec`, `ui-spec-render` e `ui-spec-host` com o demo `demo/ui-spec-demo` e a API .NET `demo/ui-spec-demo-api`; os apps `playground`, `overview`, `pwa-demo` e `e2e-builder-harness`; os specs e2e do UI Spec e do harness (os cenários de forms/dialogs/tables/login-return/layout contra o `demos` ficam); `specs/`, `.specify/` e os comandos spec-kit do Cursor; prompts e instruções do Copilot do UI Spec; a saída do `nx graph` (`graph.html`, `static/`, `.nx/`); relatórios de lint versionados (~14 MB de `.txt`); `Dockerfile`, `ng-smz.sln`, `KNOWN_BUGS.md`, `QUICK_GUIDE.md`, `package-lock.json` (o gerenciador é pnpm) e scripts/relatórios obsoletos em `scripts/`. Karma/Jasmine saem das devDependencies (só os projetos removidos usavam `ng test`; o core usa vitest); `marked`, `prismjs`, `ngx-pipes` e `@angular/service-worker` saem das dependencies por não terem uso (`animate.css` e `hover.css` ficam: o `resources/assets/scss/styles.scss` do core os importa). `package.json` ganha `build:libs` (kit → core → layout) e `lint` (todos os lints). Novo workflow `ci.yml` (build de produção das libs, vitest, `check:primeng`, build do demos; lint informativo até o baseline de ESLint pré-existente ser zerado) em todo PR; os workflows de e2e e Pages deixam de buildar os pacotes removidos. README da raiz reescrito (o anterior documentava `ngx-rbk-utils`/PrimeNG 14); READMEs dos pacotes (publicados no npm) deixam de ser o boilerplate do Angular CLI. Sem mudança de código nas libs.

### BREAKING (21.10.0-next.5) — CSS do grid legado removido (ng-smz#30)

`@ngx-smz/core` deixa de publicar `resources/assets/scss/prime-grid/_grid.scss` (clone do primeflex: `.grid`, `.grid-nogutter`, `.col`, `.col-N`, `sm:/md:/lg:/xl:col-N`, `.col-offset-N`, `.col-fixed`) e as classes `flex-gap-1/2/4` de `dialogs/responsive.scss`. Consequências no consumidor: (1) templates que ainda usem essas classes perdem o layout — migre com `scripts/migrate-grid.mjs` (tabela em `docs/migracao-grid-legado.md`); (2) `grid`/`grid-cols-*` do Tailwind passam a funcionar sem `!important` (antes eram neutralizados por `.grid { display:flex !important }`); (3) `npm run check:legacy-grid` (copie `scripts/check-legacy-grid.mjs`) falha em qualquer classe legada e na presença do CSS. Lint da lib com baseline **zero**.

### BREAKING (21.10.0-next.1) — API de layout: `row` vira número de colunas (ng-smz#28)

`SmzResponsive.row` passa a ser `SmzColumns` (1 a 12); `'col-N'` é erro de compilação. `setLayout(bp, 'col-N')`/`useLayout(campo, bp, 'col-N')` recebem o número. `horizontalAlignment`/`verticalAlignment` removidos (nunca geraram classes válidas). Formulário, grupo e conteúdo do dialog renderizam em `grid grid-cols-12 gap-4` com `col-span-N`; a largura do dialog usa `w-N/12`. O preset do ui-kit traz a `safelist` dessas classes. Geometria idêntica ao legado (baselines de ng-smz#27 inalterados). Migração: regex `row:\s*'col-(\d+)'` → `row: $1` e `(setLayout|useLayout)\(([^()]*?)'col-(\d+)'\)` → `$1($2$3)`; remover as linhas de alinhamento das configs. Guia completo em `docs/migracao-grid-legado.md`.

### Alterado
- **`21.10.0-next.11`** (regressão da next.9 apontada pelo Comercial): na barra padrão do `ui-dialog` o título tinha `shrink-0` e, em dialogs estreitos (375 px), empurrava Maximizar/Fechar para fora do dialog e mudava a altura da barra; o título volta a poder encolher/quebrar (`min-w-0`) e a área de ações do `smzTemplate="header"` fica oculta quando não há template. e2e em 375 px cobre os controles dentro do dialog.
- **`21.10.0-next.10`** (ng-smz#51, mudança de design aprovada pelo Comercial): barra superior compacta (`<= 1024px`) dos layouts athena/new-athena centraliza logo/menu/usuário (`padding: 0 15px; display: flex; align-items: center` em vez de `3px 15px 14px`) e o cluster de ações não quebra mais em duas linhas em 375px (`flex-nowrap`; `.extras-container` com `min-w-0 overflow-hidden`, o conteúdo projetado pelo app encolhe/corta em vez de empurrar o avatar para fora da barra).
- **`21.10.0-next.9`** (**breaking** no `ui-dialog`): `smzTemplate="header"` deixa de substituir o cabeçalho inteiro e passa a **acrescentar ações** à barra padrão (título `header()`, maximizar/restaurar conforme `maximizable()` e fechar conforme `closable()` continuam; o arraste pelo cabeçalho segue valendo). Quem precisa substituir a barra toda usa o novo `smzTemplate="headerFull"` (comportamento antigo). A barra também aparece com só `maximizable`. Fix #53. (Inclui o conteúdo da `next.8`/PR #52, que não chegou a ser publicada.)
- **`21.10.0-next.8`**: `@ngx-smz/core` passa a publicar `scripts/migrate-grid.mjs` e `scripts/check-legacy-grid.mjs` (uso no consumidor: `node node_modules/@ngx-smz/core/scripts/<script>.mjs`; a catraca aceita `--roots` e `--baseline` e usa o diretório atual como raiz). Guia `docs/migracao-grid-legado.md` reescrito como documento completo para consumidores novos: resumo executivo com ordem e versões, receita da rede de proteção (fase A), tabela de conversão alinhada ao codemod, tabela sintoma→causa→correção com as regressões reais do Comercial. Sem mudança de código da lib.
- **`21.10.0-next.7`** (achado do Comercial): o `.grid` legado impunha `flex-wrap: wrap !important`, então `flex-nowrap` escrito junto nunca teve efeito; ao sair o CSS legado ele "acordou" e o cabeçalho dos layouts athena/new-athena subiu ~8 px abaixo de 1200 px. Removido o `flex-nowrap` morto nos 10 templates convertidos da lib (topbar, profile-menu, comments, color-picker, file-upload, notification-item); o codemod agora descarta `flex-nowrap`/`flex-wrap-reverse` ao converter um contêiner legado e lista em "revisar".
- **`21.10.0-next.6`** (regressão da fase C apontada pelo Comercial): o cluster do usuário na barra superior dos layouts `new-athena`/`athena` tinha deslocado ~1rem porque a raiz do template de `topbar-actions` e os spans dentro de `ng-template` receberam `p-2` do codemod (no legado eram filhos de `grid-nogutter`, sem padding). Removido na lib (também em `tree-with-details`). O codemod agora atravessa `ng-template`/`ng-container` para achar o pai real e marca colunas na raiz do template em "revisar".
- **`21.10.0-next.4`** (ng-smz#29): todos os templates internos de `@ngx-smz/core` e `@ngx-smz/layout` deixam de usar o grid legado (`grid`, `grid-nogutter`, `col`, `col-N`, `flex-gap-N`, `p-col-*`...) e passam a Tailwind puro com a mesma geometria: contêineres só de `col-N` viram `grid grid-cols-12` + `col-span-N`; contêineres com `col`/`col-fixed` ou `justify-*` viram `flex flex-wrap` com `flex-1`/`flex-none`/`w-N/12`; `flex-gap-N` vira `-m-N` no contêiner + `p-N` nos filhos (exato); o gutter do `grid` puro é reproduzido com `gap-4 pb-2` (grid) ou `-mt-2 -mx-2` + `p-2` (flex). Codemod reutilizável em `scripts/migrate-grid.mjs` (`--write`, `--report`), relatório em `scripts/legacy-grid-migration-report.json`. Geometria/visual: 155/155 em 5 viewports (screenshots pixel-idênticos; só caixas de wrapper mudam). `check:legacy-grid` zerado para kit, core e layout.
- **`21.10.0-next.3`** (regressões da fase B apontadas pelo Comercial): `SetTemplateClasses` normaliza `row` em runtime (`'col-N'`, `'N'`, `'col'`/`'col-auto'` → 12; inválido é descartado com aviso em dev) — layouts persistidos em JSON/API não geram mais `col-span-NaN`; e, na grade, um template sem `extraSmall` (ou nulo) recebe a base `col-span-12`: **abaixo do primeiro breakpoint declarado o campo ocupa a linha inteira** (no legado, `col` dividia a linha com os vizinhos; para manter dois por linha em `<lg`, declare `medium: { row: 6 }`).
- **`21.10.0-next.2`**: `peerDependencies` `@ngx-smz/*` de core e layout passam a `>=21.10.0-0` (o intervalo `>=21.9.0-0` não casa com prereleases de 21.10, e `npm i` falhava com ERESOLVE). Sem mudança de código.

- **Rede de proteção do grid (ng-smz#27)**: e2e de geometria (`e2e/layout/grid-geometry.spec.ts`, baselines por caminho no DOM em 5 viewports e por plataforma) e visual (`grid-visual.spec.ts`, `toHaveScreenshot`) nos demos; vitest exaustivo do `SetTemplateClasses` (função pura movida para `common/pipes/template-classes.ts`, sem mudança de comportamento; documenta que `horizontalAlignment`/`verticalAlignment` nunca geraram classes válidas); catraca `npm run check:legacy-grid` (por token, com baseline em `scripts/legacy-grid-baseline.json`) no CI; job manual `update_baselines` no workflow E2E para regerar baselines Linux; sidebars do app `demos` ocultas abaixo de 768px (esmagavam o conteúdo).
- **`21.9.0-next.21`**: `ui-dialog` (kit, usado por `SmzDialogService`/dialogs do core): restaurar depois de maximizar deixava o `.cdk-overlay-pane` com `height`/`max-height: 100vh` e `min-*: 0` e o alinhamento flex-start do maximizado (dialog restaurado mais alto e colado ao topo). O `updateSize` do CDK só mescla as chaves recebidas; agora ao restaurar `width/height/min-*/max-*` são repostos explicitamente (vazio remove o estilo inline) e a estratégia de posição é reaplicada. e2e compara x, y, largura e altura antes/depois. Issue #25 (reaberto).
- **`21.9.0-next.19`/`next.20`**: `ui-input-mask` (e `smz-input-number`, que o usa) exibe valores numéricos no modelo (`FormControl` com `5`/`10`/`0`): `writeValue` converte para texto antes de distribuir nos slots (antes `text.length` era `undefined` e o campo abria vazio). Fix #34.
- **`21.9.0-next.18`**: dialog dinâmico do core (`SmzDialogsService`): restaurar depois de maximizar não voltava ao tamanho original. O dialog tem tamanho automático; conteúdo que fixa tamanho em px enquanto maximizado (tabelas, gráficos, componentes que medem o contentor) o deixava mais largo/alto (e, centralizado, deslocado) ao restaurar. `maximize()` agora guarda o tamanho de antes (`preMaximizeContainerWidth/Height`) e, ao restaurar, usa como teto (`max-width`/`max-height`); `width`/`height`/`style` definidos pelo consumidor são respeitados. Novo caso de demo `maximize-table` e e2e de restauração. Issue #25.
- **`21.9.0-next.17`**: `smzMergeClasses` (`smzInputText`, `smzTextarea`, botões): qualquer classe começando com `p-` (ex.: `p-col-12`, `p-column-filter`, legadas do PrimeFlex/PrimeNG) era tratada como utilitário de padding e removia o `px-input-x`/`py-*` base, deixando o campo com `padding: 0`. Agora só conta como padding o que é de fato utilitário (`p-4`, `px-[3px]`, `pl-px`, `px-auto`, tokens `p*-input-*`/`p*-control-*`). Issue #24.
- **`21.9.0-next.16`**: campos do `SmzForm` (`input-number`, `input-mask` e `calendar`): o `id` passava para o elemento host (`ui-input-number`, `ui-input-mask`, `ui-date-picker`) e o `<input>` interno ficava sem `id`/`name`, então o `label for` não associava ao campo (avisos do Chrome, clique no rótulo sem foco, autofill prejudicado). Agora o `<input>` real recebe o `id` (via `inputId`) e `ui-input-mask`/`ui-input-number` ganham o input `name`. Issue #23.
- **`21.9.0-next.15`**: dialog com tabela (`.table(...)`) e `.setSelectionAsRequired()` + `confirm().dependsOnValidation()`: marcar uma linha agora habilita o confirm de fato. A `smz-ui-table` trabalha com uma cópia de `state` (ex.: ao atualizar visibilidade de colunas), então o `isValid` gravado nela não chegava ao `TableContentComponent`; a validade agora também sai pelo novo output `validChange` da tabela.
- **`21.9.0-next.14`**: dialogs do `SmzDialogsService` (core) abertos com um `ui-drawer`/overlay do CDK aberto ficavam atrás do backdrop deles e sem receber cliques (o CDK 21 usa a top layer do navegador via Popover API, onde `z-index` não vale). A máscara do dialog passa a `popover="manual"` (top layer, empilha por ordem de abertura); o ESC do dialog do topo é tratado em captura na `window` e fecha só ele (não chega ao drawer). O container do `ui-toast` também passa à top layer para continuar visível acima de dialogs. Sem Popover API, segue só com z-index.
- **`21.9.0-next.13`**: `smz-dialog-footer` reavalia os botões `dependsOnValidation` quando o componente injetado fica válido depois da abertura (sem zone.js, mudar o campo `isValid` não agendava detecção de mudanças; o footer agora amostra a validade a cada 150 ms enquanto existir botão que dependa dela e marca a view quando muda); e os botões custom exibidos por último (`customButtonsOrder: 'last'`, padrão do builder) agora também respeitam `dependsOnValidation` (antes eram sempre habilitados).
- **`21.9.0-next.12`**: `ui-tree-table`: o cabeçalho `smzTtSortableColumn` da coluna ordenada (inclusive pelo `sortField`/`sortOrder` iniciais, sem clique) ganha destaque (`p-highlight`, fundo/cor primary) e `aria-sort`; o `ui-tree-table-sort-icon` destaca a seta ativa e expõe `data-sort-dir`.
- **`21.9.0-next.11`**: `ui-dialog`/`SmzDialogService` com `width`/`height`/`min-*`/`max-*` em % agora são relativos à viewport (aplicados ao painel do CDK Overlay; antes eram % de um painel shrink-to-fit); `ui-timeline` horizontal (`align="alternate"|"top"|"bottom"`) em grade com subgrade: marcadores na mesma linha, conector contínuo e colunas iguais (obs.: não usar a classe Tailwind `grid` no kit — o CSS legado `.grid` do core a sobrescreve com `display:flex !important`); `ui-panel` ganha `toggler="icon"|"header"` (cabeçalho inteiro alterna, com teclado/aria-expanded; controles do template `icons` não alternam); `ui-tree-table` aceita `smzTemplate="colgroup"` (larguras por coluna; `table-layout: fixed` quando existe).
- **`21.9.0-next.10`**: `ui-select` aceita `smzTemplate="item"` e `smzTemplate="selectedItem"`; `ui-multi-select` aceita `item` e `selectedItems` (paridade com `pTemplate` do `p-select`/`p-multiselect`). Sem template, mantém o `optionLabel`.
- **`21.9.0-next.9`**: `ui-input-mask` com máscara de tamanho fixo (ex.: CPF `999.999.999-99`, CNPJ) aceitava só o primeiro dígito: o `maxlength` do `<input>` era igual ao tamanho do texto exibido (`5__.___.___-__`), então o navegador bloqueava qualquer inserção. Removido o `maxlength` (o excedente já era descartado por `fitToSlots`); e2e de digitação sequencial, colar, letras, backspace/delete no meio e `unmask`.
- **`21.9.0-next.8`**: menus horizontais/sidebar dos layouts Athena, New-Athena e Hephaestus do core não emitem mais `<span class="p-ink">` nem `class="p-ripple"` (o CSS vinha do PrimeNG; sem ele o `p-ink` virava item solto do `<a>` flex e jogava o chevron do submenu para o meio e alargava os itens). Passam a usar `smzRipple` do kit. A catraca `check:primeng` agora falha se `p-ripple`/`p-ink` voltarem.
- **`21.9.0-next.7`**: token `--smz-input-px` (padding horizontal só dos campos); foco dos campos com borda + anel de 1px; paginador com botões redondos e sem links com 0 registros; item selecionado do `ui-multi-select` destacado.
- **`21.9.0-next.6`**: filtros por coluna da `smz-ui-table` aplicam sempre na hora (texto/número com debounce de 300 ms, data/booleano/multi-select/dropdown imediatos) e o botão "Aplicar" deixou de ser exibido — fechar o painel antes do debounce não perde o filtro; corrigido o NG0956 (constraints/modos de filtro rastreados por identidade recriavam a lista a cada mudança); e2e da seleção múltipla da tabela (callback do consumidor recebe os itens); filtros por coluna da tabela: selects do filtro (operador/modo) mostravam `[object Object]` (opções-objeto sem `optionLabel`; agora `label`/`value` são o padrão nos selects do kit), e clicar numa lista do CDK (multi-select, select, date-picker) fechava o painel do filtro antes de aplicar; cobertura e2e de todos os tipos de filtro (texto, numérico, moeda, data, booleano, multi-select, dropdown/multi-select/array de objetos) e de filtros acumulados; `ui-date-picker` aceita string/timestamp e ignora valores inválidos sem lançar; `smz-ui-table` (coluna ordenada, zebra, tamanho `sm`, botão e painel do filtro de coluna); `ui-select-button` segmentado; `ui-card` sem borda; botão só-ícone com largura fixa; rodapé de dialog do core. Guia de tema/PrimeFlex em `docs/guia-tema-tokens-e-primeflex.md`.
- **`21.9.0-next.5`**: corrige o menu `overlay` de `smz-menu` (callback recebia o evento em vez do dado da linha; `confirmable`/`dataMap`/`routerLink` não eram aplicados); `ui-dialog` ganha `draggable`/`resizable`/`maximizable`/`position`; `ui-tree-table` ganha filtro, `clear()`, `rowHover` e relatório de página; pequenos gaps de `smzTextarea`, `ui-input-mask`, `ui-checkbox`, `ui-color-picker`, `ui-accordion`, `SmzConfirmation`, `ui-select-button`, `ui-paginator`. Detalhes em `docs/next5-gaps-consumidor-comercial.md`.
- **`21.9.0-next.4`**: `@ngx-smz/ui-kit` ganha `ui-card`, `ui-panel`, `ui-float-label`, `ui-splitter`, `ui-progress-spinner`, `ui-tree-table`, `ui-file-upload` e `SmzConfirmationService`; a core exporta o `TableModule` (fork do `p-table`, seletores `p-*`). Mapeamento completo Prime → kit em `docs/mapeamento-prime-para-kit.md`.
- **Ícones**: `primeicons` removido; todos os ícones (`pi pi-*`) migrados para Font Awesome Free (`fa-solid fa-*`). Apps que passam ícones `pi pi-*` aos builders devem migrar para `fa-*` e carregar `@fortawesome/fontawesome-free` (`resources/assets/scss/fontawesome-free.scss`).
- **PrimeNG removido** do workspace: `primeng`, `@primeuix/themes`, `primeflex` e `tailwindcss-primeui` deixam de ser dependências (a lib de componentes é `@ngx-smz/ui-kit`). O tema passa a ser o CSS de variáveis do kit (`themes/default.css`, `.app-dark`/`.dark`) + preset Tailwind; `SmzThemeService` altera tokens em runtime. Apps: remover `providePrimeNG` e o plugin `tailwindcss-primeui`. Removidos os temas estáticos do Prime e o SCSS legado.

### Adicionado
- **`@ngx-smz/ui-spec-render`**: tipos e evento de pré-execução de ações de catálogo (**`SmzBeforeCatalogActionEvent`**, **`SmzBeforeCatalogActionMetadata`**) em **`json-render-events.types.ts`**, reexportados em **`public-api.ts`**, para observabilidade e **`cancelDefault()`** síncrono antes do handler por defeito.
- **`@ngx-smz/ui-spec-host`**: saída **`beforeCatalogAction`** em **`UiDeclarativeRendererComponent`**, fluxo de cancelamento pré-execução (**FR-003**), delegação de ações por defeito para registo em **`declarative-default-actions/`**, falha estruturada quando falta handler (**FR-006**), e paridade **Link**/**Button** para **`navigate`** (**A-002**). Reexporta tipos de pré-execução e **`DeclarativeCatalogActionHandlerContext`** (e relacionados) em **`public-api.ts`**.

### Alterado
- **`@ngx-smz/ui-spec` / `@ngx-smz/ui-spec-render`**: **`SmzOtherCatalogRendererActionName`** (evento **`SmzOtherNamedCatalogRendererActionEvent`**) passa a ser o subconjunto canónico **`JsonRenderHostOtherCatalogActionName`** (`apiCall`, `dispatch`, `export_data`, `setState`), alinhado ao que o host emite após fluxos dedicados (**`submit_form`** / **`submitForm`**, **`validateForm`**, **`navigate`**). Novos identificadores: **`JSON_RENDER_HOST_OTHER_CATALOG_ACTION_NAMES`**, **`isJsonRenderHostOtherCatalogActionName`**. O host deixa de usar asserções de tipo para esse ramo e trata **`navigate`** em **`Button`** com o mesmo destino resolvido que em **`Link`**.
- **`@ngx-smz/ui-spec`**: testes de validação negativa passam documentos inválidos como **`unknown`** para **`validateUiSpecification`** (fronteira explícita, sem dupla asserção).

### Adicionado
- **`@ngx-smz/ui-spec`**: fluxo fluente de documento com **`root`**, **`UiSpecificationElementScope.child`**, materialização síncrona **`build()`**, leitura reativa **`buildSignal()`**; **`Build()`** permanece como delegado para **`buildSignal()`** e está marcado como obsoleto (preferir **`build()`** / **`buildSignal()`**).

### Alterado (breaking)

- **`@ngx-smz/ui-spec`**: peer **`@ngx-smz/ui-spec-render`** (canonical protocol kinds). `JsonRenderElementNode.type` and **`createElement(id, type)`** use **`JsonRenderProtocolElementKind`** (not arbitrary strings). **`validateUiSpecification`** emits **`UNSUPPORTED_ELEMENT_KIND`** for non-protocol `type` values (including legacy `smz.*`). Re-exports **`JsonRenderProtocolElementKind`** and **`JSON_RENDER_PROTOCOL_ELEMENT_KINDS`** from **`@ngx-smz/ui-spec-render`**.
- **`@ngx-smz/ui-spec-host`**: **`isSupportedUiRenderKind`** accepts only json-render protocol element kinds; legacy flat **`smz.*`** types are no longer treated as supported. Migrate stored documents to protocol `type` strings (`Page`, `Form`, …).
- **`@ngx-smz/ui-spec-render`**: **`normalizeJsonRenderTreeInput`** accepts flat documents with **protocol** `type` values only; legacy **`smz.*`** flat documents must be converted explicitly via new **`migrateLegacySmzFlatSpecification`** (or pre-migrate JSON offline).
- **`@ngx-smz/ui-spec`** (`JsonRenderElementBuilder`): fluent API uses **`with*`** method names (`withProps`, `withChild`, `withVisible`, `withRepeat`, `withWatch`, `withOn`); subtree emission remains **`writeInto`**; `materializeFlat` is not public. Factory renamed **`createJsonRenderElement`** → **`createElement`**. **`UiSpecificationDocumentBuilder`** calls **`writeInto`** on the root builder.
- **`@ngx-smz/ui-spec`**: interchange público alinhado ao protocolo json-render **canônico** (`version`, `root` como **id de elemento** em string, mapa **`elements`**, `children` como **ids**). Tipos e builders renomeados (`JsonRenderSpecificationDocument`, `JsonRenderElementNode`, `JsonRenderElementBuilder`, `createElement`); removidos o modelo aninhado anterior como formato público.
- **`@ngx-smz/ui-spec-render`**: o catálogo de tipos de elemento é **`JSON_RENDER_PROTOCOL_ELEMENT_KINDS`** / `isJsonRenderProtocolElementKind` (nomes de protocolo: `Page`, `Form`, …). Tipos e normalização renomeados: `JsonRenderTreeSpec`, `JsonRenderTreeNode`, `normalizeJsonRenderTreeInput`; removidos `SmzJsonRenderSpec`, `SmzNode`, `SmzNodeType`, `isSmzNodeType`, `SMZ_KNOWN_NODE_TYPES`, `normalizeSmzJsonRenderSpecInput`. A árvore aninhada preserva `type` do protocolo; o mapeamento antigo `map-protocol-to-smz-tree` foi substituído por `build-protocol-render-tree.ts`. Documentação e CHANGELOG descrevem a migração.
- **`@ngx-smz/ui-spec-host`**: `normalizeValidatedUiSpecificationToJsonRenderTree` substitui `convertValidatedUiSpecificationToSmzJsonRenderSpec`. O catálogo de suporte (`isSupportedUiRenderKind`) alinha-se ao protocolo json-render documentado.

### Alterado
- **Pacotes publicados**: renomeação coordenada **`@ngx-smz/json-render`** → **`@ngx-smz/ui-spec-render`** e **`@ngx-smz/ui-render`** → **`@ngx-smz/ui-spec-host`**; pastas **`projects/ngx-smz-ui-spec-render`** e **`projects/ngx-smz-ui-spec-host`**; `tsconfig` **`paths`**, **`angular.json`**, scripts npm, workflow **E2E**, e tarefas VS Code atualizados (**A-011**, **FR-029**–**FR-031**).
- **`demo/ui-spec-demo`**: removida a rota e a página dedicadas **`/json-render`**; o fluxo integrado permanece em **`/ui-spec-ui-render`** (**FR-027**).

### Adicionado
- App **demos** (rota **`ui-spec-ui-render`**): página com **PrimeNG Tabs** (`p-tabs`) em três abas—JSON estático de **`/assets/ui-spec/login-spec-playground.json`**, especificação equivalente via **`Build()`**, e aba **API** que só carrega especificação após **fetch** explícito; base HTTP configurável em `projects/demos/src/app/pages/demos/ui-spec-ui-render/ui-spec-demo-api.config.ts`. E2E: `e2e/ui-spec-ui-render-tabs.spec.ts`.
- **`demo/ui-spec-demo-api`**: API HTTP mínima **.NET 10** (sem autenticação) com dois endpoints JSON de especificação UI para a aba API; ver `demo/ui-spec-demo-api/README.md` e `specs/230-ui-spec-ui-render/contracts/demo-api-contract.md`.
- Bibliotecas **`@ngx-smz/ui-spec`** (contratos e validação json-render alinhados a `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`, builders com `Build()` reativo) e **`@ngx-smz/ui-spec-host`** (mapeamento de protocolo para **`@ngx-smz/core`**, canal estruturado para o host). Matriz de cobertura: [`specs/230-ui-spec-ui-render/protocol-coverage-matrix.md`](specs/230-ui-spec-ui-render/protocol-coverage-matrix.md).
- Documentação de consumo: [`specs/230-ui-spec-ui-render/quickstart.md`](specs/230-ui-spec-ui-render/quickstart.md); skills Cursor/Copilot em `projects/ngx-smz-ui-spec/docs/references/skills/` e `.github/copilot-instructions.md`.
- Biblioteca **`@ngx-smz/ui-spec-render`**: renderização declarativa do cenário de login de referência a partir de especificação JSON (nós SMZ), formulários reativos com validadores MVP, canal `specificationInvalid` para specs inválidas, e emissão de ações `submit` / `navigate` para o host; integração de demonstração no app **demos** (rota json-render). Testes unitários com Vitest e E2E com Playwright conforme a feature `001-json-render-mvp`.
- Suíte E2E com Playwright para o app **demos** (`e2e/`), scripts `e2e` / `e2e:ci`, e workflow de CI em `.github/workflows/e2e-demos.yml` (Chromium, cenários offline-safe).

### Alterado
- **`@ngx-smz/ui-spec-render`**: `validateSpec` delega validação estrutural e de protocolo a **`validateUiSpecification`** (`@ngx-smz/ui-spec`, **A-002**); mantém regras específicas do catálogo **SMZ** (`smz.*`, props obrigatórias, alvo de navegação). Peer **`@ngx-smz/ui-spec`** adicionado.

[21.1.17] - 2026-05-07

### Corrigido

- **`@ngx-smz/core` / `ngx-smz-ui`**: `SmzFormInputValidatorBuilder` passa a fundir `validatorsPreset` com valores por omissão (`isRequired: false`, limites `null`) em vez de `= {}`, evitando que só `.validators()` sem `.required()` herde **`Validators.required`** do default global (`forms.validators.isRequired`).

### Adicionado

- **`@ngx-smz/core` / `ngx-smz-ui`**: `SmzFormInputValidatorBuilder` estende **`SmzBuilderUtilities`** (`if`, `ifDevelopment`, `ifProduction`, `endIf`, `for`) no encadeamento de validadores.
- **Demos**: caso **Validators: if / endIf (build-time)** (`validator-utilities`) em `projects/demos/.../forms-use-cases.ts`.
- **E2E**: `e2e/forms/smz-form-input-validator-builder.spec.ts` (projeto Playwright `chromium-demos`); matriz atualizada em `e2e/COVERAGE.md` e `e2e/COVERAGE-DETAILS.md`.

[21.1.16] - 2026-04-16

### Corrigido
- Correção do erro ao tentar exibir a mensagem de erro em um input de arquivo.

[21.1.15] - 2026-04-14

### Adicionado
- **`@ngx-smz/core`**: **`SmzHelpDialogService`** foi adicionado recurso para exibir a ajuda em um dialog.

[21.1.13] - 2026-04-13

### Alterado
- Foram introduzidas strings literais de classe para Tailwind JIT nos builders de diálogos e linha do tempo, permitindo um tratamento mais eficiente das utilidades de min-height e margem.
- O método `setMinHeight` em `SmzDialogBuilder` passou a utilizar um mapeamento para classes de percentuais de viewport, melhorando a legibilidade e a manutenção do código.
- O método `addGap` em `SmzTimelineViewBuilder` foi refatorado para usar um mapeamento semelhante para utilidades de margem, promovendo maior consistência no framework.

[21.1.12] - 2026-04-13

### Alterado
- **`@ngx-smz/core`**: **`ThemeManagerService`** agora usa o **`DOCUMENT`** para criar o link do css.

[21.1.11] - 2026-04-13

### Alterado
- **`@ngx-smz/core`**: **`namesof`** agora usa um separador opcional para construir o nome da propriedade.

[21.1.10] - 2026-04-13

### Alterado
- **`@ngx-smz/core`**: **`MenuHelperService`** agora usa **`computed`** para construir o menu e o perfil, garantindo que o menu seja atualizado quando o menu de navegação for alterado.

- Breaking Changes:
- Agora é necessário usar o **`MenuHelperService`** para construir o menu e o perfil nos apps que usam o sidebar pelo provider **`provideSmzUILayout`**.

Exemplo:
```ts
import { MenuHelperService } from '@ngx-smz/core';
import { appSidebar } from './layout/app.sidebar';

provideAppInitializer(async () => {
  inject(MenuHelperService).bindNavigationMenuToSidebar(appSidebar);
});
```

[21.1.6] - 2026-04-09

### Alterado
- O painel da pagina login foi ajustado para melhorar a experiência de usuário.

[21.1.5] - 2026-04-08

### Corrigido
- Correção do erro ao tentar acessar o endpoint de comentários.

[21.1.4] - 2026-04-08

### Adicionado
- Ajustes no layout para melhorar a experiência de usuário.
- As páginas de erro e not found do @smz-ui/core agora estão disponíveis no @smz-ui/layout e usam o layout moderno.
- Inclusão automática do módulo de Toast @smz-ui/core Outlet.
- Ajustes no url-checker para melhorar a performance.

### Breaking Changes
- Agora é necessário a inclusão das rotas de erro e not found no app.routes.ts.

```ts
import { ErrorsRoutes } from '@ngx-smz/layout';

export const routes: Routes = [
  ...ErrorsRoutes, // Error Page, Access Page, Not Found Page
];
```

[21.1.3] - 2026-04-07

### Alterado
- **`@ngx-smz/core`**: **`showDialog`** foi tipado para **`showDialog<TEntity, TResponse>`**.

[21.1.1] - 2026-03-20

### Adicionado
- Nova função `withHelp(message: string)` no builder do formulário para adicionar um help tooltip.
- Nova função `withCustomTooltip(message: string)` no builder do formulário para adicionar um custom tooltip.
- Nova função `withPopover(content: string)` no builder do formulário para adicionar um popover.

[21.1.0] - 2026-03-18

### Adicionado
- Nova função `useErrorHandlingAsDialog()` no builder do http behaviors para usar o tratamento de erros como dialog.
- Nova função `useRfc9110ProblemDetails()` no builder do http behaviors para usar o tratamento de erros como rfc9110 problem details.
- Nova função `useCustomProblemDetails(extractor: (error: unknown) => string[])` no builder do http behaviors para usar um extractor customizado para o tratamento de erros.

### Alterado
- useErrorToastNotifications foi renomeada para useErrorHandlingAsToast.

[21.0.5] - 2026-03-17

### Corrigido
- Versão estável do pacote @ngx-smz/core.

[21.0.3] - 2026-03-17

### Corrigido
- Correção do erro ao emitir os outputs na primeira inicialização.

[21.0.2] - 2026-03-17

### Adicionado
- Nova propriedade `emitAllOutputsOnLoad` no builder do formulário para emitir todos os outputs na primeira inicialização.

[21.0.0-alpha.4] - 2026-03-05

### Alterado
- **Form (smz-form-group):** outputs renomeados para maior clareza:
  - `changed` → `initialStateChanged` (emite quando o valor atual difere do valor inicial).
  - `onChange` → `previousStateChanged` (emite quando o valor atual difere do valor anterior).
- **SmzFormViewdata:** propriedades adicionadas para alinhar com a semântica dos outputs:
  - `hasChangesFromInitialState`: indica se o valor atual difere do valor inicial.
  - `hasChangesFromLastKnownState`: indica se o valor atual difere do valor anterior.

### Corrigido
- Correção do erro ao tentar criar um linked dropdown com o flattenResponse desabilitado.

[21.0.0-alpha.2] - 2026-02-12

### Atualizado
- Proteção para erros de tipo na pipe UrlCheckerPipe.

[21.0.0-alpha.1] - 2026-02-10

### Atualizado
- Atualização para Angular 21.
- Atualização para PrimeNG 21.
- Atualização para PrimeFlex 4.
- Atualização para PrimeIcons 7.
- Atualização para TailwindCSS 3.4.17.

[19.6.1] - 2026-02-05

### Corrigido
- Correção do erro ao tentar parsear um blob que não é um JSON.

[19.6.0] - 2026-02-05

### Atualizado
- @ngx-smz/layout e @ngx-smz/core agora possuem a mesma versão.
- A flag `useLegacyThemeManager` foi removida do pacote @ngx-smz/core.
- Foi adicionado um scss para o layout legacy do primeng no pacote @ngx-smz/layout:
  - Aplique o scss no seu arquivo de styles.scss:
  - Para usar o layout legacy:
    - no seu arquivo de styles.scss:
      ```scss
        @use '@ngx-smz/layout/resources/layout/legacy-layout.scss';
      ```
  - Para usar o layout moderno:
    - no seu arquivo de styles.scss:
      ```scss
        @use '@ngx-smz/layout/resources/layout/layout.scss';
      ```

[19.5.3] - 2026-02-03

### Melhorias
- Remoção do tema legacy do primeng para usar o tema do primeng. A flag `useLegacyThemeManager` foi adicionada para permitir a utilização do tema legacy do primeng. O valor padrão é não usar o tema legacy do primeng.

[19.5.1] - 2026-01-16

### Adicionado
- Foi adicionado suporte para conversão automatica de data e hora para a propriedade "createdAt".

[19.5.0] - 2026-01-15

### Adicionado
- Nova função `normalizeDateToUtc()` para normalizar datas para UTC, removendo informações de horário.

### Melhorias
- Normalização de datas em campos de calendário quando `showTime` está desabilitado, garantindo que apenas a data seja enviada sem informações de horário.
- Aprimoramento da função `fixDateProperties()` para normalizar datas de propriedades que começam com 'date', terminam com 'Date' ou são 'birthdate', removendo informações de horário e mantendo apenas a data.

[19.4.3] - 2025-01-15

### Atualizado
- Atualização da versão do pacote @ngx-smz/core para 19.4.3.
- Atualização das dependências peer para suportar Angular >=19.2.0 <21.0.0.

[19.4.2] - 2025-01-15
[17.3.3] - 2025-10-31

- Exposição do componente de arvore do prime (dt) a partir do nosso SmzTreeComponent

[17.3.2] - 2025-01-27

### Corrigido
- Correção do comportamento de submit automático em formulários quando o usuário pressiona Enter em campos de texto.
- Implementação de prevenção do submit nativo do HTML para evitar submissão indesejada de formulários.
- Adição de controle explícito sobre eventos de teclado (Enter) em formulários através do método `onEnter()`.

### Melhorias
- Aprimoramento do controle de foco automático em formulários com a diretiva `focusFirstInput`.
- Melhoria na configuração de comportamentos de formulário para maior flexibilidade no controle de submissão.

[19.3.9] - 2025-01-15

### Adicionado
- Suporte para Angular 20 no pacote @ngx-smz/core, mantendo compatibilidade com Angular 19.

[19.3.8] - 2025-01-15

### Adicionado
- Suporte para WritableSignal como fonte de dados nas tabelas através do método `addSignalSource()` no SmzTableBuilder.
- Nova funcionalidade de overlay panel para diálogos com configuração de posicionamento e destaque visual.
- Melhorias na configuração de diálogos com novos métodos para controle de foco automático e estilos de container.

### Melhorias
- Aprimoramento do sistema de diálogos com suporte a configurações mais flexíveis de comportamento e estilos.
- Otimização do componente de tabela para melhor performance com fontes de dados reativas.
- Refatoração dos modelos de diálogo para suportar configurações mais avançadas de overlay panel.

[19.3.7] - 2025-08-13

Foi corrigido o problema onde o editar perfil não funcionava para aplicações com apenas um perfil por usuário.

[19.3.6] - 2025-07-16

### Melhorias
- Modificação na configuração de logging para permitir que 'restrictedScopes' aceite strings, proporcionando maior flexibilidade na configuração dos escopos de log.
- Ajuste no serviço de logging para lidar com escopos de string, melhorando a flexibilidade do sistema de logging.

[19.3.5] - 2025-07-15

### Adicionado
- Aprimoramento do serviço de logging com métodos groupCollapsed e groupEnd para melhor organização dos logs.
- Exportação do tipo ScopedLogger para melhorar as capacidades de logging.

[19.3.3] - 2025-05-30

### Adicionado
- Funcionalidade de warning nos inputs de formulário para melhor feedback ao usuário.
- Novo componente LabelComponent para renderização consistente de labels em formulários.
- Aprimoramento das capacidades de logging nos componentes de grupo de formulário para melhor rastreabilidade.

[19.3.2] - 2025-05-27

### Melhorias
- Refatoração da configuração de logging para usar 'restrictedScopes' ao invés de 'scopes', proporcionando maior clareza na configuração.
- Consolidação da inicialização de logging na configuração da aplicação para melhor clareza e manutenibilidade.

[19.3.1] - 2025-05-27

### Adicionado
- Introdução da funcionalidade de logging com novo LoggingService, LoggingConfig e LoggingScope.
- Aprimoramento dos serviços de navegação e título de página com capacidades de logging para melhor rastreabilidade.

[19.3.0] - 2025-05-27

### Adicionado
- Aprimoramento dos estilos e funcionalidades da topbar com novos recursos de botão voltar e título de página.
- Introdução de serviços de navegação e título de página para melhor gerenciamento de roteamento.

[19.2.5] - 2025-05-27

### Melhorias
- Remoção da codificação hardcoded de URL do servidor nas chamadas de API.
- Refatoração dos serviços para utilizar configuração de ambiente para manipulação dinâmica de URLs.

[19.2.4] - 2025-05-27

### Adicionado
- Novo AccessControlService para validação de claims.
- Aprimoramento dos componentes de layout para utilizar verificações de claim para visibilidade de itens de menu.

[19.2.3] - 2025-05-27

### Melhorias
- Refatoração do ToastService para incluir opções de progresso.
- Implementação de novo SmzToastComponent para exibição aprimorada de mensagens.
- Remoção de imports não utilizados do SmzToastModule em diálogos e layouts.

[19.2.1] - 2025-04-24

### Melhorias
- Remoção de estilos não utilizados do angular.json.
- Refatoração dos componentes de mensagem em smz-dialogs e smz-forms para usar p-message.
- Aprimoramento da configuração do tailwind com novas cores de tema e gradientes de fundo.
[17.3.1] - 2025-07-24


Update version to 17.3.1 and enhance dialog input conversion logic to include hidden fields in response. Added 'forceIncludeInResponse' property to control models and adjusted visibility checks in form view data processing.

[17.3.0] - 2025-03-17

Foi atualizada a propriedade `overrideResponseFormat` introduzida para fornecer flexibilidade no controle do formato das respostas em campos de formulário.
Os valores suportados agora são:

- `AppendIdSuffix`: Adiciona 'Id' ou 'Ids' ao nome da propriedade de saída.
- `IdOnly`: Retorna apenas o ID sem alterar o nome original da propriedade.
- `Raw`: Retorna o valor original sem qualquer modificação.

[17.2.27] - 2025-03-07

Correção nos selectors que fazem verificação do tentant. Agora todas as verificações são convertidas para minuscula e a comparação é feita com o tenant alias ao inves do name.

[17.2.26] - 2025-02-26

Foi adicionada a propriedade outputFormat: 'base64' aos metadados dos campos do tipo file no Ui Definition. Com essa atualização, o input de arquivos agora funciona corretamente para formulários criados via Ui Definition, tanto manualmente quanto pelo Fluent.

Por padrão, o formato 'base64' foi adotado, pois está alinhado ao contrato estabelecido com os endpoints que utilizam Ui Definition. A propriedade outputFormat é essencial para o correto funcionamento do campo file, sendo obrigatória para seu uso.

No entanto, é possível sobrescrever o outputFormat em casos específicos, especialmente para cenários onde a Ui Definition é carregada via Fluent.

[17.2.25] - 2025-02-24

Melhorias no suporte a múltiplos campos de formulário vinculados em cascata:

Agora, ao alterar o valor de um dropdown que influencia múltiplos outros dropdowns em cascata, o formulário reage corretamente, garantindo a limpeza dos dados dependentes. Além disso, ele preserva o valor padrão quando aplicável, respeitando a lógica da seleção atual.

## [17.2.23] - 2025-02-21

Ajustes gerais no tema new Athenas (para Fapeng)

## [17.2.21] - 2025-02-19

### Adicionado
Novo comportamento para aninhamento de dados na resposta, utilizando um delimitador definido pelo usuário.
Agora, ao identificar um separador específico no nome dos inputs, os dados são organizados em objetos aninhados, melhorando a estrutura e a manipulação da resposta.

- Método `withNestedResponseKeySeparator` para configurar o delimitador utilizado no aninhamento dos campos de resposta.
  *Observação: o separador “.” não é permitido.*

Atualização na propriedade de configuração, que agora passa a ser `nestedResponseKeySeparator`, deixando claro que o comportamento se refere ao aninhamento das chaves na resposta.

## [17.2.19] - 2025-02-18
Nova opção para personalizar as classes das logos do footer: rightSideImageStyleClass
Essa nova opção sobscreve classes de largura.

## [17.2.18] - 2025-02-12
Fix para Filtro de data e hora para funcionar na coluna de data

## [17.2.17] - 2025-02-12
Implementação de Filtro com data e hora na tabela para coluna datatransform.
Agora o fluente da tabela possui a opção: .setFilter(SmzFilterType.DATE_TIME)

## [17.2.16] - 2025-02-12
Correção da validação para campos ocultos.

## [17.2.15] - 2025-02-12
O formulário agora enviar o objeto tipado no FormBuilder como parametro da função de visibilidade.

## [17.2.14] - 2025-02-11
Implementação opção no fluente de formulários para permitir configurar a visibilidade de campos a partir de uma função.

## [17.2.10] - 2025-01-30
Implementação de feature para ajustar o alinhamento da toolbar sem titulo

## [17.2.9] - 2025-01-29
Adicionado metodo que permite forçar o filtro do data transform da tabela para ser o valor transformado ao inves do original. Útil para casos onde o valor transformado já é o final e não contém metadados ou HTML.

## [17.2.8] - 2025-01-29
Correção dos filtros da coluna Data Transform da tabela.

## [17.2.7] - 2025-01-28
Implementação de tratamento de erro para os casos onde a imagem do avatar retorna 404. Agora o placeholder será colocado na imagem na barra superior.

## [17.2.6] - 2025-01-28
Implementação de tratamento de erro no componente de Input Text Button.

## [17.0.0-rc.2] - 2024-05-08
Merge das features que estavam na Main

## [17.0.0-rc.1] - 2024-05-06
Migração para o Angular 17 e Prime 17

## [16.6.6] - 2024-05-02
Ajustes na mecânica de login para permitir customização externa.

## [16.6.2] - 2024-04-18
Correção da mensagem "Entre com suas credenciais xxx" na tela de login.

## [16.6.1] - 2024-04-09
Fix no pipe que captura os dados da coluna dataTransform da tabela (funcionalidade publicada na 16.4.14).
Fix no input de arquivos, onde ele tentava executar o FileReader em um arquivo mesmo quando a opção de binário estivesse selecionada. Agora, o input só executa o FileReader quando o output for base64. Para binário, nenhuma manipulação é realizada, possibilitando selecionar arquivos maiores de 2gb sem travamento ou sobrecarga para os browsers.

Breaking Changes:
O fluent dos validadores de form não possuem mais o retorno diretamente para o group:
ANTES: .validators().required().group
AGORA: .validators().required().input.group
Isso foi modificado para garantir que o retorno ao grupo será feito pelos builders dos inputs pois cada um deles pode realizar uma verificação individual. Do jeito antigo, os validadores bypassavam essas verificações causando bugs ocultos.

## [16.5.7] - 2024-04-02
Funcionalidade que permite ou bloqueia a inserção de itens customizados no autocomplete area tag.

## [16.5.6] - 2024-04-01
Opção para permitir ou proíbir valores personalizados no Autocomplete Tag Area

## [16.5.5] - 2024-03-28
Novo Input Autocomplete Tag Area

## [16.5.3] - 2024-03-28
Fix no input TagArea.

## [16.5.2] - 2024-03-26
Implementação do Repositório de Forms: Agora, os formulários abertos são mantidos em um repositório unificado, facilitando a interação e o acesso cruzado entre diferentes forms. Isso permite que comportamentos customizados em um form específico possam interagir com outros forms abertos simultaneamente.

Group Reaction no Custom Behavior: Com a nova implementação do repositório de forms, o "Group Reaction" dentro do custom behavior foi aprimorado. Agora, é possível alterar a visibilidade de um grupo em um form baseando-se em mudanças ocorridas em um dropdown de outro form. Essa feature amplia significativamente as possibilidades de interação dinâmica entre diferentes partes de uma aplicação, melhorando a experiência do usuário ao permitir reações mais complexas e integradas entre os formulários.

## [16.5.0] - 2024-03-14 (Testado com primeng-16.0.2)
Adicionado um componente de input de árvore ao formulário, permitindo seleções simples, múltiplas ou por checkbox através da configuração Fluent.

## [16.4.17] - 2024-03-01
Adicionado um novo recurso de cache que armazena o último Tenant utilizado para login na aplicação. Isso proporciona uma experiência de usuário mais ágil, permitindo uma reautenticação mais rápida e eficiente em usos subsequentes da aplicação.

## [16.4.16] - 2024-02-27
Adicionada a Diretiva smzResponsiveBreakpoints: Uma nova diretiva foi introduzida para permitir a criação de layouts responsivos de maneira mais intuitiva e flexível. Esta diretiva permite mostrar ou esconder elementos com base nos tamanhos de tela especificados através de media queries.

## [16.4.15] - 2024-02-27
Adicionado suporte para aceitar templates diferentes para versão landscape e portrait na seção de extras da topbar no tema New Athenas.
Adicionada flag (hideResponsiveMenuButton) para esconder o botão de acionar menu lateral nos casos de portrait.

## [16.4.14] - 2024-02-09
Adicionado suporte para adicionar um dado alternativo para filtros nas colunas de DataTransform, Icon e Custom na tabela.
Agora a tabela adiciona um novo campo por item para cada uma dessas colunas para armazenar o dado a ser renderizado (_dom_) ou filtrado (_filterable_), dessa forma todo o cálculo é feito apenas uma vez, facilitando a renderização e a busca pelos dados.

## [16.4.13] - 2024-02-09
Fix no filtro global em colunas com dataTransform

## [16.4.12] - 2024-02-09
Adicionando suporte para filtro global em colunas com dataTransform

## [16.4.11] - 2024-02-09
Adicionada funcionalidade para filtrar elementos string com multiselect na tabela (SmzFilterType.MULTI_SELECT_STRING).
A mecanica de produzir o dado para as colunas com dataTransform foi refeito para suportar o novo filtro. Agora o dado é pré transformado apenas quando detectada qualquer modificação nos dados da tabela, resultando em melhoria significativa de performance. Antes o dado era transformado durante a criação do elemento DOM.

## [16.4.4] - 2023-11-22

### Adicionado
Adicionada a opção para definir a rota autenticada e não autenticada pelo fluente de configuração

## [16.4.3] - 2023-11-10

### Adicionado
Adicionado suporte para Tooltip nos botões de ação inline da tabela.

## [16.3.3] - 2023-11-01

### Melhorias
- SmzUiTree - Lógica de Seleção Aprimorada:
Introduzimos uma lógica de seleção melhorada para a SmzUiTree.
Agora, a árvore considera tanto preenchimentos parciais quanto totais ao selecionar nós.
Se todos os filhos de um nó estiverem completamente selecionados até o final do seu branch, esse nó é considerado totalmente selecionado.
Se alguns (mas não todos) filhos de um nó estiverem selecionados, o nó é marcado como parcialmente selecionado (partialSelected = true).

Nota importante: os itens selecionados na árvore agora passaram a incluir os pais. Atentar para filtrar pelos itens selecionados que possuem leaf = true para identificar apenas os nós finais selecionados.

## [16.3.1] - 2023-10-06

### Adicionado
- Adicionado suporte para mensagens de erro da versão 7.1.1 (Rbk) do backend.
Agora o frontend suporta mensagens de erro nos formatos: string, string[] e { errors: string[] };

## [16.2.51] - 2023-09-13

### Breaking Changes
- O método "addInputWithContext" nos builders de Cards foi renomeado para "addDataToInput"

### Adicionado
- Adicionada suporte para compartilhar o contexto de um card em components back e front.

## [16.2.5] - 2023-09-13

### Adicionado
- Adicionada a opção para persistir o estado de um card durante a mudança dos dados.

## [16.2.3] - 2023-08-30

### Adicionado
- Adicionado uma nova opção no Fluent que permite forçar o login a utilizar apenas letras minúsculas.

## [16.1.2] - 2023-08-14

### Novas Funcionalidades
- Implementação de interfaces genéricas no builder de Cards.
- Adição do método setStylesConditionally no builder de criar Cards.

### Melhorias
- Mudança de posicionamento do dropdown de seleção de origens de dados na visualização em Card.

## [16.0.9] - 2023-08-10

### Adicionado
- Um novo recurso, chamado addButtonWithCondition, foi implementado para permitir que os desenvolvedores adicionem botões condicionados na tela de erro. Isso significa que esses botões só serão exibidos com base em certas condições, oferecendo uma experiência mais personalizada ao usuário final, dependendo das circunstâncias que causaram o erro.

## [16.0.8] - 2023-08-10

### Melhoria
- O recurso de uiDefinitions agora é automaticamente adicionado aos required database states.
- O módulo de login agora carrega a lista de Tenants automaticamente se o projeto tiver configurado para suportar múltiplos Tenants.

### Correção
- O DatabaseStateGuard foi atualizado para carregar a lista de Tenants quando o projeto estiver habilitado para usar o TenantSwitch. Antes, a lista só era carregada se o projeto não fosse configurado como single Tenant.

## [16.0.7] - 2023-08-09

### Adicionado
- Novo método overrideCacheTimeout para permitir a alteração do tempo de cache do estado do database.

## [16.0.6] - 2023-08-09

### Alterado
- Botão de Edição em Editable Table: A funcionalidade do botão de editar na 'editable table' foi modificada. Anteriormente, o botão sumia ao ser desabilitado. A partir desta versão, ele permanecerá visível, mas estará desabilitado, indicando que a ação de edição não pode ser executada naquele momento.

## [16.0.6] - 2023-08-09

### Alterado
- Botão de Edição em Editable Table: A funcionalidade do botão de editar na 'editable table' foi modificada. Anteriormente, o botão sumia ao ser desabilitado. A partir desta versão, ele permanecerá visível, mas estará desabilitado, indicando que a ação de edição não pode ser executada naquele momento.

## [16.0.5] - 2023-08-08

### Adicionado
- Adicionado setUpdateActionCondition na editable table: Este método permite aos desenvolvedores controlar a visibilidade do botão de edição para cada item específico da tabela, oferecendo mais flexibilidade na interface da tabela editável.
- Adicionado setRemoveActionCondition na editable table: Similarmente ao método acima, este permite aos desenvolvedores determinar quando o botão de remoção deve ser visível para cada item da tabela


## [16.0.4] - 2023-08-07

### Adicionado
- A funcionalidade de busca global na tabela foi aprimorada para suportar a busca por células que contenham um array de objetos SimpleNamedEntity.


## [16.0.3] - 2023-08-02

### Ajustado
- Demo de Modules: Melhoramos o demo dos módulos para apresentar de forma mais clara e efetiva as funcionalidades disponíveis.

### Corrigido
- Change Detection na inicialização da tabela: Resolvemos um problema que estava afetando a detecção de mudanças na inicialização da tabela. Agora, qualquer alteração realizada será corretamente detectada e refletida na tabela.

### Adicionado
- Nome de arquivo padrão para exportação da tabela para excel: Implementamos uma nova funcionalidade que adiciona um nome de arquivo padrão quando você exporta a tabela para Excel. Isso facilita o processo de exportação e organiza melhor os arquivos exportados.

## [16.0.2] - 2023-07-19

### Adicionado
- Adicionadas as propriedades tagsContainerStyleClass e infosContainerStyleClass para personalização do componente de Cards com template Info-A.

## [16.0.1] - 2023-07-19

### Adicionado
- Adição de novas propriedades de estilo para o componente de Cards: Três novas propriedades foram introduzidas para permitir a estilização personalizada do componente de Cards.
  > dataViewContentStyles: Permite aplicar estilos personalizados ao conteúdo da visualização de dados no Card.
  > dataViewStyleClass: Fornece uma maneira de aplicar uma classe de estilo personalizado à visualização de dados no Card.
  > gridStyleClass: Facilita a aplicação de uma classe de estilo personalizada à grade do Card.
- Adição de opção para mostrar/esconder dropdown de seleção de layout no componente de Cards: Foi implementada uma nova funcionalidade que permite ao usuário decidir se deseja exibir ou ocultar o dropdown de seleção de layout no componente de Cards.

### Corrigido
- Resolução de conflito de estilos no Card do tipo Info-A: Foi corrigido um problema de conflito de estilos que estava ocorrendo com o Card do tipo Info-A

## [16.0.0] - 2023-07-17

### Adicionado
- Foi adicionado suporte ao Angular 16 para o tema New Athena.

## [15.4.13] - 2023-07-07

### Adicionado
- Suporte a pesquisa do filtro de seleção de colunas da tabela.

## [15.4.12] - 2023-07-07

### Fix
- Recurso de personalização de estilo para cada célula da tabela através da nova propriedade cellStyleClass.

## [15.4.11] - 2023-07-07

### Adicionado
- Adicionado recurso de personalização de estilo para cada célula da tabela através da nova propriedade cellStyleClass. Através desta propriedade, os usuários agora podem definir classes de estilo customizadas para o container principal de cada célula na tabela.

## [15.4.10] - 2023-07-06

### Adicionado
- Adição da propriedade preserveLayoutInSmallDevices na tabela, permitindo controle sobre se o layout da tabela deverá permanecer o mesmo para dispositivos com telas menores.

### Melhorado
- Melhorias na responsividade do módulo de notificações, otimizando a exibição e interação em diferentes tamanhos de tela.

## [15.4.9] - 2023-07-06

### Adicionado
- Modo debug para identificar os diferentes breakpoints de resolução na interface. Esta adição irá ajudar na detecção de resoluções de tela específicas, aprimorando a experiência do usuário em diferentes dispositivos.

### Alterado
- Ajustes na estratégia de detecção de mudanças nos componentes de troca de domínio, topbar e topbar actions. Isso garantirá uma melhor sincronização e atualização desses componentes, proporcionando uma experiência de usuário mais fluida e consistente.

### Suporte
- Suporte no tailwindcss para as variáveis de secondary-color e secondary-color-text. Essa atualização permite que os desenvolvedores manipulem mais facilmente as cores secundárias na folha de estilo, contribuindo para uma personalização mais flexível e consistente.

## [15.4.8] - 2023-07-05

### Novas funcionalidades
- Adicionadas as diretivas ngIfLandscape e ngIfPortrait, permitindo a implementação de comportamentos específicos para cada orientação de tela. (#1)
- Implementado o componente smzResponsive, que facilita a criação de templates responsivos adaptados para as orientações Landscape e Portrait. (#2)

### Melhorias
- Realizadas melhorias de responsividade na topbar do tema New Athenas, aprimorando a experiência do usuário em diferentes formatos de tela. (#3)
- O componente de notificações foi aprimorado para ser responsivo, passando a aparecer em overlay para dispositivos em orientação landscape e em diálogo para dispositivos em orientação portrait. (#4)
- O componente de trocar Tenant foi atualizado para ser responsivo, agora sendo apresentado em dropdown para dispositivos em orientação landscape e em diálogo para dispositivos em orientação portrait. (#5)

### Alterações técnicas
- Adicionada a classe setContainerStyles no DialogBuilder, possibilitando a personalização das classes de estilo da div de conteúdo. (#6)

### Commits

- #1 Adicionadas diretivas para orientações de tela.
- #2 Componente para templates responsivos implementado.
- #3 Melhorias de responsividade na topbar do tema New Athenas.
- #4 Componente de notificações agora responsivo.
- #5 Componente de trocar Tenant agora responsivo.
- #6 Personalização de estilos no DialogBuilder adicionada.

## [15.4.7] - 2023-07-05

### Adicionado

#### Tabela
- Adicionada funcionalidade de botões de ação nos cabeçalhos de tabelas
