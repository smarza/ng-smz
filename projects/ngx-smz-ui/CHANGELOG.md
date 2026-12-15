# Changelog — @ngx-smz/core

Pacote **@ngx-smz/core** (código-fonte em `projects/ngx-smz-ui`). Formato: [Keep a Changelog](https://keepachangelog.com), [SemVer](https://semver.org).

**Histórico antigo** (monólito do repositório, muitas entradas mistas com layout ou outros pacotes): [`docs/CHANGELOG-legacy-unified.md`](../../docs/CHANGELOG-legacy-unified.md) — pesquisar por **`@ngx-smz/core`** / **`ngx-smz-ui`**.

[Unreleased]

[21.12.3] - 2026-12-15

Só o `@ngx-smz/core`. Na tela, sem mudança visível.

### Corrigido

- **PDF de documentos no modo escuro: o texto das tabelas saía com a cor do escuro.** A correção do 21.10.6 punha o clone no modo claro no `onclone`, mas o html2canvas copia inline o estilo calculado da página para tudo o que está dentro de um elemento com hífen na tag (`smz-document-content`, `smz-document-table`), e faz isso antes do `onclone`. Uma célula cuja cor acompanha o modo (por exemplo `var(--smz-fg)`) saía quase branca sobre o papel branco. Agora a página fica no modo claro só enquanto o html2canvas monta o clone, e volta ao modo em que estava antes da próxima pintura, também quando a geração falha. Vale para os renderers `html2pdf` e `jspdf`. Os `onclone` e `ignoreElements` que o app passa continuam sendo chamados (smarza/ng-smz#175).

[21.12.2] - 2026-12-11

Só o `@ngx-smz/core`. Sem mudança visível.

### Corrigido

- **Calendário com `useTimeOnly()` perdia o horário.** O valor do calendário na resposta do formulário era normalizado para meia-noite UTC sempre que `showTime` era falso, inclusive no campo só de horário: `getHours()` devolvia o deslocamento do fuso (21 em Brasília) em vez da hora escolhida. Agora a normalização só acontece quando não há horário na tela (nem `useDateAndTime()` nem `useTimeOnly()`); com `useTimeOnly()` o valor é o `Date` escolhido, com hora e minuto locais. O calendário de data continua devolvendo meia-noite UTC do dia escolhido, que deve ser lido com os getters UTC (`getUTCDate()`...) ou enviado como está. Quem contornava com `.useTimeOnly().useDateAndTime()` pode tirar o `useDateAndTime()` (smarza/ng-smz#170).

### Adicionado

- **`fixDates({ keepTime: [...] })`.** O `fixDates()` converte chaves `date*`, `*Date` e `birthdate` em data local sem hora, o que zera a hora de um campo de data e hora com esse nome (por exemplo `scheduleDate`) e, perto da meia-noite UTC, muda o dia. As chaves listadas em `keepTime` viram `Date` com o instante preservado, em qualquer nível do objeto. Sem a opção, nada muda. `fixDateProperties(data, options)` aceita a mesma opção; tipo `FixDatesOptions` exportado (smarza/ng-smz#170).

### Documentação

- `AI.md`: `keepTime` do `fixDates` e o valor que o calendário devolve em cada modo (smarza/ng-smz#170).
- **`AI.md`: seção "Workarounds and reporting"** e uma linha no `llms.txt`. Diz ao agente de um app consumidor para não contornar o `@ngx-smz/core` por fora (CSS contra o DOM interno, `::ng-deep`, `!important`, `as any`, `setTimeout`, patch) antes de decidir se a correção é da lib ou do app, o que um relato precisa trazer e como instalar o plugin `smz`, que faz a triagem e abre o issue. Sem mudança de código.

[21.12.1] - 2026-12-10

Só o `@ngx-smz/core`. Sem mudança visível.

### Corrigido

- **`SmzDocumentBuilder`: linha sem células.** O getter `.content` do `SmzDocumentRowBuilder` somava os `colspan` com `reduce` sem valor inicial e lançava `TypeError: Reduce of empty array with no initial value` numa linha sem células, por exemplo `.row().for([], ...).content` dentro de um `.if(false)` (o `.if` executa o bloco e só descarta o resultado no `.endIf`). Agora a soma parte de 0 e o `build()` ignora a linha vazia ao normalizar os `colspan`; fora de um `.if(false)`, a linha sai como uma linha vazia do documento (smarza/ng-smz#167).
- **`<smz-ui-document>` sem `state`.** Com `[state]` nulo ou indefinido, o componente lançava `Cannot read properties of undefined (reading 'header')` e `(reading 'globals')` a cada detecção de mudanças. Agora não renderiza nada até receber o estado, e aplica a escala de fonte (`globals.font.scale`) quando o `state` chega ou muda, não só na criação (smarza/ng-smz#167).

### Documentação

- JSDoc de `SmzBuilderUtilities.if` e `AI.md`: o bloco entre `.if(false)` e `.endIf` é sempre executado (smarza/ng-smz#167).

[21.12.0] - 2026-12-07

Sai junto com `@ngx-smz/ui-kit` `21.12.0` e `@ngx-smz/layout` `21.12.0`. O peer `@ngx-smz/ui-kit` passa a `>=21.12.0 <22.0.0`, com os três pacotes na mesma versão. Sem mudança visível para quem não define os tokens de padding do diálogo.

### Corrigido

- **Padding do cabeçalho e do rodapé do diálogo pelo tema.** O `SmzDialogsService` escrevia em linha no cabeçalho `padding: behaviors.contentPadding` e `padding-bottom: 0em` (no rodapé, `padding-top: 0em`), o que vencia `dynamicDialog.header.padding` e `dynamicDialog.footer.padding`: num cabeçalho pintado pelo tema (`dynamicDialog.header.background`, 21.11.0), o título e o botão fechar encostavam na base da faixa. Agora o estilo em linha lê o token e só cai em `contentPadding` quando o app não o define (`var(--smz-dynamic-dialog-header-padding, <topo> <direita> 0 <esquerda>)`; no rodapé, `0` e o token nas laterais e na base). O token conta como definido quando o app o põe no arquivo de tema, num tema por escopo (`[smzTheme]`) ou por `SmzThemeService.setVariable`; o padrão convertido por `base.rootFontSize` ou `base.scale` (por exemplo raiz de 14px) fica em `--smz-dynamic-dialog-header-padding-default` e `--smz-dynamic-dialog-footer-padding-default`, que não vencem `contentPadding`. Sem token definido pelo app, o cabeçalho e o rodapé medem o mesmo que na 21.11.0, com ou sem `contentPadding`, em qualquer raiz e escala; com `dynamicDialog.header.padding` definido, o token manda em todos os lados do cabeçalho, base incluída, e `dynamicDialog.footer.padding` nas laterais e na base do rodapé (o topo do rodapé continua 0; por isso `dynamicDialog.footer.padding` aceita um valor só). `contentPadding` continua valendo para o conteúdo. Sem `contentPadding` (`padding('')`) não há estilo em linha e valem as regras de `dialog.css`. Padrão de `dynamicDialog.header.padding`: `1.25rem 1.25rem 0`, o que o cabeçalho já media (smarza/ng-smz#160).

- **Seletor de idioma** (`localization-switch`, botão `switch-tenant` das topbars do core): o ícone usa `text-ui-fg` em vez do utilitário legado `text-text-color`, que lia `--text-color` e fazia o verificador de tema acusar o app (o `content` do Tailwind do consumidor varre o `fesm2022` do core). Mesma cor no preset padrão (smarza/ng-smz#161).

### Adicionado

- Galeria do design system: cena `smz-dialogs/header-token` (cabeçalho pintado com `dynamicDialog.header.padding: '0.75rem 1rem'`, título centrado na faixa); função `smzDialogPaddingStyles` (interna) com teste unitário, e `e2e/dialogs/dialog-header-padding-token.spec.ts` medindo o padding do cabeçalho com e sem o token; cena `smz-dialogs/root-font-14` (`base.rootFontSize: 14` no tema e raiz de 14px, diálogo com `padding('0.5em')`) e casos do mesmo teste que medem cabeçalho e rodapé com raiz de 14px, sem o token e com ele (smarza/ng-smz#160).

[21.11.0] - 2026-12-07

Sai junto com `@ngx-smz/ui-kit` `21.11.0` e `@ngx-smz/layout` `21.11.0`. O peer `@ngx-smz/ui-kit` passa a `>=21.11.0 <22.0.0`: o core usa o template de item do `ui-select-button` e tokens novos do kit. Mudanças visíveis: o campo de texto com botão (smarza/ng-smz#152) e o título do cabeçalho do `smz-ui-tree` (smarza/ng-smz#151).

### Adicionado

- **Diálogo dinâmico**: `dynamicDialog.header.background` (padrão `{dialog.header.background}`) e `dynamicDialog.header.color` (padrão `{dynamicDialog.color}`, a cor que o título já herdava). Para um cabeçalho escuro nos diálogos do core: `dynamicDialog.header.background`, `dynamicDialog.header.color`, os tokens `dialog.action.*` do kit (cor e fundo dos botões do cabeçalho) e `dynamicDialog.action.hover.color`, que mantém o padrão `{color.fg.default}` e não segue `dialog.action.hover.color` (smarza/ng-smz#142).
- **Campo de texto com botão**: `textButton(...).setSeverity('primary' | 'secondary' | 'danger' | 'success' | 'warning')` (`SmzTextButtonControl.severity`), padrão `primary` (smarza/ng-smz#152).
- Galeria do design system: cenas `accordion/disabled` (smarza/ng-smz#140), `button/raised` (smarza/ng-smz#141), `select-button/item-template` (smarza/ng-smz#156), `smz-trees/header-solid` (smarza/ng-smz#151), `smz-forms/text-button` (smarza/ng-smz#152) e entrada `order-list` (`default`, `selection`, `disabled`, `no-controls`; smarza/ng-smz#143).

### Alterado (mudança visível)

- **Campo de texto com botão (`textButton(...)`)**: o botão volta à cor primária e fica na mesma linha do campo, alinhado e com a mesma altura. Na `21.10.x` ele saía amarelo (`styleClass="p-button-warn"` fixo no template) e 10,5px abaixo do campo (um `mt-3` que sobrou da versão PrimeNG); antes da migração era primário. Para outra cor, use `setSeverity(...)` (smarza/ng-smz#152).
- **Título do cabeçalho do `smz-ui-tree`**: deixa de ser um `<h3>` e não herda mais o estilo global de heading do app. É um `div` com `role="heading" aria-level="3"` e `data-smz-part="title"`, com tamanho, peso, cor e margem pelos tokens `tree.header.title.fontSize` (`1.0625rem`), `tree.header.title.fontWeight` (`700`), `tree.header.title.color` (`{color.fg.default}`) e `tree.header.title.margin` (`0.5rem`, o `m-2` que o `h3` já declarava). O que muda é o tamanho: o título não segue mais o `h3` global do app (no issue, 24,5px) e fica em 17px; a margem continua 8px em volta e o peso, negrito. Um app que estilizava `h3` com outro peso ou outra cor deixa de afetar o título. Na galeria do demos, onde o `h3` global tinha margem `1.5rem 0 0.5rem` e peso 600, a referência visual do `smz-trees` muda. Para o tamanho antigo, defina os tokens no tema (smarza/ng-smz#151).

### Corrigido

- **Botões do cabeçalho do `smz-ui-tree`** (customizados, expandir/colapsar nó e árvore, selecionar tudo/limpar) recebem `rounded`, `variant` e `severity` do `smzButton` em vez de classes `p-button-*` em `styleClass`. `buttonType` (`rounded|square` + `filled|outlined|borderless`) e `color` do builder voltam a valer quando o tema define outro padrão de botão (`defaults.button`) (smarza/ng-smz#151).
- **Painel de notificações**: o seletor de pasta volta a mostrar o ícone e a contagem de cada pasta (mostrava `fa-solid fa-inbox` como texto). O nome acessível de cada opção é o nome da pasta com a contagem ("Caixa de Entrada (4)"), por um texto `sr-only` no template (smarza/ng-smz#156).
- **Sino de notificações ao recarregar a página**: `SmzNotificationsService.init()` carrega as notificações uma vez na hora quando a sessão já está autenticada na inicialização, e o sino aparece sem esperar o primeiro `updateRate`. Sem sessão, a carga continua só com `LocalLoginSuccess`/`RemoteLoginSuccess` e o intervalo. Apps que despacham `NotificationsUiActions.LoadAll` no inicializador como contorno podem retirá-lo (smarza/ng-smz#147).
- **`smz-ui-chart` criado fora do documento** (diretiva estrutural, `ng-template`, aba ainda não ligada) não recebe mais cor vazia do estilo computado. Até o host entrar no documento vale o padrão do Chart.js; nesse momento o componente relê as cores dos tokens `chart.*` e redesenha sem animação (`syncThemeColors()`) (smarza/ng-smz#145).

[21.10.7] - 2026-12-05

Cursor de mão só nas linhas da tabela que têm ação. Só o core muda (smarza/ng-smz#153).

### Corrigido

- **`smz-ui-table` com cursor de mão em toda linha.** O `<tr>` do corpo tinha a classe `p-selectable-row` fixa, e o estilo da tabela põe `cursor: pointer` nela. Uma tabela sem clique, expansão ou seleção sugeria uma ação que não existe. Agora a classe só entra quando a linha reage ao clique: `rowBehavior.isClickable` com `clickCallback` (`setRowClickCallback`), `rowBehavior.expandRowOnClick` ou `caption.rowSelection.isEnabled`. Sem nenhuma delas a linha fica com o cursor padrão. O realce de hover não muda, porque não depende dessa classe. Quem estilizava `.p-selectable-row` no app passa a ver o estilo só nas linhas com ação.

[21.10.6] - 2026-12-03

O PDF dos documentos sai sempre no modo claro. Só o core muda (smarza/ng-smz#138).

### Corrigido

- **PDF de documento com as cores do modo escuro.** Com o app em modo escuro (`app-dark`), o html2canvas clona o documento com o `<html>` escuro, e os tokens `--smz-*` do clone resolviam para o bloco escuro. O PDF saía com texto quase branco no papel branco e cabeçalho de tabela escuro, embora o papel aparecesse certo na tela. O `onclone` dos dois renderizadores (`html2pdf` e `jspdf`) agora põe o clone no modo claro antes de converter as cores: tira as classes escuras da raiz (`app-dark`, `dark`, as de `SMZ_DARK_ROOT_SELECTORS`) e marca `data-smz-mode="light"` e `color-scheme: light`. O mesmo documento gera o mesmo PDF nos dois modos. Só o clone muda. O `onclone` do app continua rodando depois e já recebe o clone no modo claro.

[21.10.5] - 2026-12-02

Ajuste da correção da `21.10.4`, sem mudança visível. Só o core muda (smarza/ng-smz#132).

### Corrigido

- **Conversor de cores do PDF**: em vez de pintar uma cor fixa antes, valida a cor com `CSS.supports('color', …)` antes de ler o pixel no canvas. Uma cor inválida volta sem conversão. A `21.10.4` foi mergeada durante a queda do GitHub Actions de 2026-12-02 e não passou pelo gate `check:design-tokens`, que acusou o literal de cor. Agora passa.


[21.10.4] - 2026-12-02

Correção do PDF dos documentos. Só o core muda; `@ngx-smz/ui-kit` e `@ngx-smz/layout` continuam na `21.10.1` (smarza/ng-smz#129).

### Corrigido

- **`smz-ui-document` não gerava o PDF depois da `21.10.0`.** Os utilitários de cor do kit usam `color-mix()`, que o navegador devolve no estilo computado como `color(srgb …)`. O html2canvas 1.x, usado pelo html2pdf.js e pelo `html()` do jsPDF, não entende essa função e falhava com `Attempting to parse an unsupported color function "color"`. Os dois renderizadores (`html2pdf` e `jspdf`) passam a registrar um `onclone` que converte para `rgb()`/`rgba()` as cores do clone (`color()`, `oklab()`, `oklch()`, `lab()`, `lch()`, `hwb()`), como declarações inline `!important` só no clone; a tela não muda. Um `onclone` passado pelo app em `html2pdfOptions.html2canvas` ou `htmlOptions.html2canvas` continua rodando depois.
- **Loader preso quando a geração falha.** A falha do html2pdf/jsPDF não era tratada e o loader global ficava aberto. Agora o loader fecha, o erro vai para o console e um toast de erro avisa "Não foi possível gerar o PDF.".


[21.10.3] - 2026-12-01

Documentação para agentes de IA e uma correção de autorização. Sai junto com `@ngx-smz/layout` `21.10.1` e `@ngx-smz/ui-kit` `21.10.1` (smarza/ng-smz#125).

### Adicionado

- **`AI.md` e `llms.txt` no pacote**, no formato do ui-kit, para os assistentes de IA dos apps consumidores: montagem com `SmzUiBuilder`; estados de banco (`addDatabase`) e de feature (`addFeature`), cache, pré-carga por rota com `RbkDatabaseStateGuard`/`RbkFeatureStateGuard` e um exemplo completo de estado novo (`useCodeGenerator` não é recomendado em código novo); `BaseApiService` e `fixDates`; autenticação, claims e tenant; builders tipados de tabela, formulário, diálogo, documento, gráfico, árvore e menu; `getData<T>()`, chaves da resposta, validação, dropdown encadeado e `resetState`; `onSave`/`showPersistentDialog`; exportação para Excel e PDF; e o que nunca fazer.

### Corrigido

- **`*rbkClaimGuard` mostrava o conteúdo sem checar a claim.** A diretiva testava o `Observable` devolvido por `store.select`, sempre verdadeiro. Passa a ler a claim com `selectSnapshot` uma vez, quando o input muda. Quem tem a claim não vê diferença; quem não tem deixa de ver o bloco. Para reagir a login ou troca de claims, use o pipe `rbkCanAccess`.


[21.10.2] - 2026-11-30

Correções de tipagem sobre a `21.10.1`, sem mudança em runtime. Só o core muda; `@ngx-smz/ui-kit` e `@ngx-smz/layout` continuam na `21.10.0`. Saiu antes como `21.10.2-next.0`.

### Corrigido

Duas correções de tipagem, sem mudança em runtime, relatadas pelo primeiro app consumidor:

- **`getData` aceita interfaces** (smarza/ng-smz#120). `FormGroupComponent.getData` e `SmzFormViewdata.getData` passam de `<T extends Record<string, unknown>>` para `<T extends object = Record<string, unknown>>`. Uma interface (sem assinatura de índice implícita) dava TS2344 e exigia asserção; sem argumento de tipo, o retorno continua `Record<string, unknown>`.
- **Transformação de exportação devolve o valor da célula** (smarza/ng-smz#121). `setExportTransform` e `SmzTableColumn.export.dataCallback` passam a devolver o novo tipo exportado `SmzExportCellValue` (`string | number | boolean | Date | null`) em vez de `string`. Uma coluna `exportAs(BOOLEAN)` só exporta `boolean` (outro valor vira célula vazia), e a tipagem anterior obrigava a devolver texto.

[21.10.1] - 2026-11-30

Correção de tipagem sobre a `21.10.0`, sem mudança em runtime. Só o core muda; `@ngx-smz/ui-kit` e `@ngx-smz/layout` continuam na `21.10.0`. Saiu antes como `21.10.1-next.0`.

### Corrigido

- **Tipagem da ação do botão salvar (sem mudança em runtime).** O diálogo despacha `new action(payload)`, mas `showPersistentDialog` tipava `action` como função `(payload: TPayload) => void` e `SmzDialogCallbacks.onSaveAction` como `(payload?: unknown) => void`: a classe de uma ação NGXS só passava com `as unknown as ...`. Os dois, e `SmzDialogBuilder.onSave()`, passam a usar o novo tipo exportado `SmzDialogSaveAction<TPayload>` (`new (payload: TPayload) => unknown`). Uma função comum, que quebrava no `new` em tempo de execução, passa a ser recusada pelo compilador. Relatado pelo primeiro app consumidor depois da `21.10.0` (smarza/ng-smz#101).

[21.10.0] - 2026-11-29

Versão estável da linha `21.10.0-next.*` (épica smarza/ng-smz#89, "Design System SMZ", validada em dois apps consumidores), para quem vem da `21.8.2`. Sai junto com `@ngx-smz/ui-kit` `21.10.0` e `@ngx-smz/layout` `21.10.0`. O resumo do kit (arquivo de tema, tokens, presets, CLI) está no [CHANGELOG da raiz](../../CHANGELOG.md); o detalhe de cada pré-release continua abaixo, em "Histórico das pré-releases".

### Adicionado

- **Tema**: `SmzUiBuilder.setTheme(tema)` recebe o arquivo de tema do app (`defineSmzTheme` do kit) e o `NgxSmzUiModule.forRoot` o aplica na inicialização. Os módulos com interface do core (tabelas, easy-table, árvore com detalhes, diálogos, formulários, mensagens, notificações, faqs, cards, documentos, comentários, timeline, gráficos, gauge, login, troca de tenant, aviso de lista vazia) leem tokens de componente; o padrão de cada token reproduz o valor que estava fixo.
- **Editor de tema**: `SmzUiBuilder.enableThemeEditor(options)` (desligado em produção por padrão, carregado sob demanda): tokens das três camadas, modo, densidade, escala, inspetor por `data-smz-part`, contraste AA, presets, exportação (`defineSmzTheme`, JSON do `smz-theme apply`, DTCG, CSS) e gravação no arquivo de tema.
- **Tema de usuário final**: `SmzUiBuilder.enableEndUserTheme({ tokens, claim, store })`, com `SmzThemeStore` (há implementação em `localStorage`).
- **Galeria de referência**: `SMZ_DESIGN_SYSTEM_GALLERY_ROUTES` monta uma página por componente com variantes e estados; `SMZ_GALLERY_ENTRIES` (multi) registra entradas do app e de outras bibliotecas.
- **Diálogos**: botão Cancelar pelo tema (`defaults.dialog.cancelButtonVariant` e `cancelButtonSeverity`), `setIcon` nos botões custom do rodapé, `--smz-dialog-footer-gap`, `buttons().customButtonsOrder('first' | 'last')`.
- **Tabelas**: rodapé de totais (`useSubTotal`), `footerOnly()`, `setRowSelectable`, `allowSingleSelection`, `SmzTableSelectionHandle`, pesquisa por palavras soltas (`setGlobalFilterMode('allWords')`, `setFilterAllWords()`).
- **Formulários**: `defaults.form.checkbox.labelPosition` no tema e `setLabelPosition('inline' | 'above')` no campo; `SmzFormGroupBuilder` na API pública.
- **Toasts e tooltips**: `SmzUiBuilder.setToastDefaults` (`showProgress`, `pauseOnHover`, `maxVisible`, `groupDuplicates`, `lifeBySeverity`), `ToastService.loading(...)`, `SmzUiBuilder.setTooltipDefaults`.
- **Login**: `.allowTenantSwitching().keepRouteOnTenantSwitch()` mantém a rota atual na troca de tenant.
- `scripts/migrate-grid.mjs` e `scripts/check-legacy-grid.mjs` publicados com o pacote.

### Alterado (pode exigir ajuste no app)

- **PrimeNG removido**: o core usa o `@ngx-smz/ui-kit` (novo peer, `>=21.10.0-0 <22.0.0`) e `@angular/cdk`. Saem os peers `primeng`, `@primeuix/themes`, `primeflex`, `primeicons` e `tailwindcss-primeui`; os ícones da lib são Font Awesome Free (`@fortawesome/fontawesome-free`, `resources/assets/scss/fontawesome-free.scss`). O `TableModule` exportado é um fork do `p-table` com os seletores `p-*`.
- **API de layout dos builders** (`21.10.0-next.1`): `SmzResponsive.row` é o número de colunas (1 a 12); `setLayout(bp, 'col-N')` e `useLayout(campo, bp, 'col-N')` recebem o número; `horizontalAlignment` e `verticalAlignment` saem. Abaixo do primeiro breakpoint declarado o campo ocupa a linha inteira.
- **CSS do grid legado removido** (`21.10.0-next.5`): `prime-grid/_grid.scss` (`.grid`, `.col-N`…) e `flex-gap-1/2/4` não são mais publicados. Migração com `scripts/migrate-grid.mjs` e `docs/migracao-grid-legado.md`.
- **Textos do kit**: `NgxSmzUiModule.forRoot` inicializa sozinho as traduções do `SmzUiBuilder`, os modos de filtro e os filtros do core; não depende mais do `smz-ui-outlet` dos layouts antigos. `PrimeConfigService` não recebe mais parâmetro no construtor.
- **Checkbox do formulário**: o nome aparece uma vez, ao lado da caixa (antes o `smz-label` de cima repetia o nome); `useLabel(texto)` põe o nome em cima e o texto ao lado da caixa; `hideLabel()` deixa o nome ao lado.
- **Diálogos**: `cancelClass: 'p-button-outlined'` sai do padrão do `SmzDialogBuilder`, de `setDialogsConfigManually` e do preset `CriticalConfirmation`; o mesmo visual vem de `defaults.dialog.cancelButtonVariant`.
- **Toasts**: aviso e erro ficam 8s (`lifeBySeverity`), no máximo 5 visíveis, repetidas viram contador, sucesso e informação passam a `role="status"`.
- **Tooltips da lib** também abrem no foco por teclado (padrão `tooltipEvent: 'both'` do kit).
- **`treeWithDetails.panel.borderColor`** passa a `{color.line.default}` (no escuro a borda era quase branca).
- **Preset Tailwind do core**: sai a escala `surface-50`…`surface-900` (a do kit já valia).
- Cores que estavam fixas em estados fora da galeria passam a seguir o tema (mensagens de validação, ícones booleanos, arrastar arquivo, nó não selecionável).

### Corrigido

- Cascata de visibilidade dos formulários em N níveis (a correção da `21.8.2` está nesta linha), pesquisa global configurável do `smz-ui-cards` (a da `21.8.1`), `hasUnsavedChanges` do `statusChanges`, linked dropdown sem `defaultValue`, botões e edição inline do `smz-input-list`, destaque da linha selecionada e tamanho `extra-small` da tabela, conteúdo do `smz-comments`, altura do `smz-ui-tree` e do campo de lista, fundo da página de login pronta (`login.page.background`) e `MenuHelperService.bindNavigationMenuToSidebar`.
- Galeria: cena nova `card` › `theme-scope`, com `[smzTheme]` em `smzThemeMode` claro e escuro lado a lado, para a correção do escopo com modo fixo do kit (`varejo-101-escopo-claro`, smarza/ng-smz#101; detalhe no [CHANGELOG da raiz](../../CHANGELOG.md)).

### Depreciado (saem na 22.0)

- Layouts `athena`, `new-athena` e `hephaestus` (aviso no console em desenvolvimento), `theme-manager`, `SmzContentTheme`/`SmzContentThemes`, `ColorSchemaDefinition`/`SmzColorSchemas` e as folhas `layouts/smz-theme-*.scss`, `extras/colors.scss`, `extras/dividers.scss`, `pages/app-exceptions.scss`, `smz-ui.scss`, `smz-contents.scss` e `dialogs/responsive.scss`.
- Vocabulário Tailwind herdado do preset do core (`bg-surface-a`, `text-text-color`, `bg-primary-color`…) e a opção `important: true`.

### Como atualizar

1. Atualize os três pacotes juntos para `21.10.0` e troque o PrimeNG pelo kit (passos no [CHANGELOG da raiz](../../CHANGELOG.md), "Como atualizar").
2. Converta o tema com `npx smz-theme migrate <theme.css>` e aplique com `SmzUiBuilder.setTheme(tema)`.
3. Converta `row: 'col-N'` e as classes do grid legado (`docs/migracao-grid-legado.md`).
4. Troque os layouts antigos por `<app-layout>` do `@ngx-smz/layout`: `docs/design-system/migracao-layout.md`.
5. Referência para agentes: `node_modules/@ngx-smz/ui-kit/AI.md`.

### Histórico das pré-releases

As entradas abaixo são as pré-releases que compõem a `21.10.0`, da mais nova para a mais antiga.

### 21.10.0-next.38 — alinhamento de versão (smarza/ng-smz#101)

Sem mudança no core: sobe junto com `@ngx-smz/ui-kit` e `@ngx-smz/layout` (`varejo-101-submenu-borda`, os painéis do menu horizontal e do slim ficam dentro da viewport; detalhes no CHANGELOG do layout).

### 21.10.0-next.37 — fundo da página de login pronta segue `login.page.background` (smarza/ng-smz#101)

Os ids entre colchetes são os do relato do consumidor.

### Corrigido

- **[varejo-101-pares-e-login] Página de login pronta (`smz-ui-login-page`, rota de login com `useSmzLoginModule`) ignorava o token `login.page.background`.** O `LoginComponent` chamava `setBackground('bg-[#1e293b]')` e essa classe fixa trocava a padrão do builder (`SMZ_LOGIN_DEFAULT_STYLE_CLASS.background`, `bg-ui-login-page`): um app com `components.login.page.background` no tema continuava com o fundo `rgb(30, 41, 59)`. Agora a página usa `bg-ui-login-page` (e segue o token) quando o app o configura: no tema aplicado pelo `SmzThemeService` ou com a variável `--smz-login-page-background` já presente no `<html>` (folha gerada pelo CLI, `setVariable`). Sem essa configuração, o fundo continua `#1e293b`, como antes. O padrão do token não muda (`{color.primary.default}`, o fundo da galeria e das telas que o app monta com o `SmzLoginBuilder`), então nenhuma captura muda. A página `smz-ui-superuser-login-page` (fundo `bg-black`) segue a mesma regra. Um `setBackground()` em `authentication().login()` continua vencendo os dois. Helper interno `smzLoginPageBackground` em `builders/smz-login/login-page-background.ts`, com testes em `login-page-background.spec.ts` (sem configuração, tema que só troca a primária, token no tema, variável no `<html>`, sem documento).

### 21.10.0-next.36 — menu do `MenuHelperService` no `appSidebar` (smarza/ng-smz#101)

Os ids entre colchetes são os do relato do consumidor.

### Corrigido

- **[varejo-101-doc-sidebar] `MenuHelperService.bindNavigationMenuToSidebar(appSidebar)`.** O guia de migração dizia que, para apps que montam o menu com `setMenu`/`setMenuBuild`, o bind mantinha o signal da sidebar do `@ngx-smz/layout` atualizado; o código só mesclava o menu de navegação da autorização (`rbkUtils.authorization.navigationMenu`) ao que o signal já tinha, e o menu do app (`menu`) nunca era copiado: a barra ficava vazia. Agora, quando o app definiu o menu por `setMenu` ou `setMenuBuild`, o signal recebe uma cópia de `menu` (que já inclui o menu de navegação, sem mesclar de novo) a cada `setMenu` e a cada `rebuild()`, inclusive os disparados por `RemoteLoginSuccess` e `LocalLoginSuccess`; com `setMenuBuild`, a partir do primeiro `rebuild()` (antes dele o signal fica como está). App que nunca chamou `setMenu` nem `setMenuBuild`: exatamente como antes. Testes em `menu-helper-service.spec.ts` (os dois caminhos e os rebuilds de login).
- **Tipagem (sem mudança em runtime).** `SmzFormGroupBuilder`, o tipo devolvido por `SmzFormBuilder.group()`, passa a sair na API pública (export nomeado em `smz-forms/public-api.ts`). `showPersistentDialog` ganha o genérico `TPayload` (padrão `unknown`) e a ação passa a ser `(payload: TPayload) => void`: uma ação com payload tipado é aceita sem `as unknown as (payload?: unknown) => void`. Uso em tempo de compilação em `smz-dialogs/utils/dialogs.spec.ts`.

### 21.10.0-next.35 — alinhamento de versão (smarza/ng-smz#101)

Sem mudança no core: sobe junto com `@ngx-smz/ui-kit` e `@ngx-smz/layout` (m10-f16, o loader da casca segue `ApplicationSelectors.globalIsLoading`; detalhes no CHANGELOG do layout).

### 21.10.0-next.34 — checkbox com o nome ao lado da caixa e aviso de lista vazia no tema (smarza/ng-smz#101)

Os ids entre colchetes são os do relato do consumidor.

### Alterado

- [f13] **Checkbox do formulário: o nome volta para o lado da caixa.** O padrão de `next.32` e `next.33` (nome só em cima da caixa, f6c) é revertido: um checkbox avulso sem opção mostra o nome uma vez, ao lado da caixa (`[x] Usar autenticação do windows *`), como no app legado e nas definições de UI vindas do servidor, que não têm builder por campo. O `*` de obrigatório e os ícones de ajuda e aviso acompanham o nome; a mensagem de validação fica embaixo. Capturas `smz-forms` e `smz-forms-checkbox-label` (claro e escuro) regravadas de propósito.

### Adicionado

- [f13] **`defaults.form.checkbox.labelPosition`** no arquivo de tema: `'inline'` (padrão, nome ao lado da caixa) ou `'above'` (nome em cima, o visual de `next.32`). Precedência: `useLabel(texto)` (nome em cima e o texto próprio ao lado), `hideLabel()` (nome ao lado da caixa), a opção nova do campo `setLabelPosition('inline' | 'above')` (propriedade `labelPosition` de `SmzCheckBoxControl`), o tema e, por fim, `'inline'`. `smzResolveCheckboxLabel` e os tipos `SmzCheckBoxLabelPosition`, `SmzFormDefaults` saem na API pública. A cena `checkbox-label` mostra as duas posições (padrão do componente e tema `'above'`), com campo obrigatório, ajuda e erro.
- [f14] **Aviso de lista vazia (`smz-data-info`, também no estado vazio do `smz-ui-table` e da árvore)**: grupo novo `dataInfo` com `dataInfo.image.maxWidth` (`250px`, o valor fixo de antes, agora `max-w-ui-data-info-image-max`) e `dataInfo.title.fontSize` (`{layout.heading.h3.fontSize}`, o tamanho que o título já tinha num app com `@ngx-smz/layout`). O título lê o token numa regra de especificidade baixa (`smz-data-info h3`): vence a regra `h3` da casca e perde para regras do app com classe, como antes; por isso nenhuma captura existente muda (na galeria o `h3` do app de demonstração continua valendo). Cena nova `title` na entrada `smz-data-info`, fora da regra de `h3` do demos (marcador `data-smz-gallery-native-headings`). As partes ganham `data-smz-part="image"` e `"title"`.

### 21.10.0-next.33 — alinhamento de versão (smarza/ng-smz#101)

Sem mudança no core: sobe junto com `@ngx-smz/ui-kit` e `@ngx-smz/layout` (correções da casca no CHANGELOG do layout).

### 21.10.0-next.32 — o que o app consumidor ainda precisava de CSS próprio (smarza/ng-smz#101)

Os ids entre colchetes são os do relato do consumidor. O padrão de cada token novo é o valor de hoje.

### Adicionado

- [f10] **Tabela**: `table.paginator.background` (`transparent`), `table.paginator.borderColor` e `table.paginator.borderWidth` (linha sob o paginador; `0` por padrão), `table.paginator.paddingX` (`0`), `table.caption.fontWeight` (`400`) e `table.rowMenu.height`/`table.rowMenu.color` (botão "…" do menu de linha nos tamanhos `small` e `extra-small`). Cena nova `row-menu-small` na entrada `smz-tables`.
- [f10] **Diálogo do core**: `dynamicDialog.action.borderColor` e `dynamicDialog.action.borderWidth` (borda dos botões fechar, maximizar e minimizar; `0` por padrão).
- [f10] **Troca de tenant**: `tenantSwitch.minWidth` (`auto`) em `smz-tenant-switch`. O componente só aparece com usuário autenticado e tenants no estado do app, então não tem entrada na galeria (`gallery-entries.ts`, como `access`).
- [f6b] **Login**: `login.card.maxWidth` (`28rem`, o antigo `md:max-w-md`) e `login.logo.width` (`40%`, o tamanho `medium` que o `SmzLoginBuilder` aplicava por padrão: sem `setLogoSize()`, o logo recebe `w-ui-login-logo`; com ele, a classe do tamanho escolhido, como antes).

### Alterado

- [f11] **`treeWithDetails.panel.borderColor`** passa de `{color.fg.default}` para `{color.line.default}`. Em tema escuro os painéis ganhavam uma borda quase branca. Mudança visual de propósito: capturas `smz-tree-with-details` (claro e escuro) regravadas. O app que quer a borda antiga define `treeWithDetails.panel.borderColor: '{color.fg.default}'` no tema.
- [f6c] **Checkbox do formulário mostra o nome uma vez**: o `smz-label` de cima e o rótulo ao lado da caixa escreviam o mesmo `name`. Agora o nome fica só em cima; com `hideLabel()` ele vai para o lado da caixa, e `useLabel(texto)` (o opt-in que já existia, `showLabel`/`label`) mostra o texto próprio ao lado da caixa, como o builder sempre pretendeu (antes o texto de `useLabel` era ignorado). Capturas `smz-forms` (claro e escuro) regravadas; cena nova `checkbox-label`.

### Corrigido

- [f6a] **`smz-ui-tree` ocupa a altura do contêiner**: o host passa a `block h-full` e o `ui-tree` interno (`scrollHeight="flex"`) também; com altura no contêiner, a árvore rola por dentro em vez de empurrar a página, como o antigo `scrollHeight="flex"` do PrimeNG. Cena nova `fill-height` na entrada `smz-trees`.
- [f6d] **Altura do campo de lista** (`input.height` do controle de lista, padrão `200px`) chega ao `ui-listbox`: a lista do kit ignorava a altura de `listStyle` (ver o CHANGELOG raiz).
- [f7] **Folhas do `styles.scss` do core que liam variáveis legadas**: `extras/browser.scss` (preenchimento automático dos campos: `--surface-d`, `--text-color`, `--surface-f`), `extras/pretty-json.scss` (`--primary-color`, `--surface-400`, `--surface-900`) e `pages/app-exceptions.scss` (`--text-color-secondary`, `--primary-color`) passam a ler `--smz-line`, `--smz-fg`, `--smz-surface-2`, `--smz-primary`, `--smz-fg-subtle` e `--smz-fg-muted`. Com `legacy-layout.scss` o valor é o mesmo; sem ele, os campos preenchidos pelo navegador perdiam borda, fundo e cor do texto. Fora dessas três folhas, todas as leituras de variável legada do core estão nos três layouts legados e nas folhas congeladas (`smz-layouts`, `smz-contents.scss`), que só valem com esses layouts. O guia `docs/design-system/migracao-layout.md` diz quando remover `legacy-layout.scss`.

### 21.10.0-next.31 — alinhamento de versão (smarza/ng-smz#101)

### Corrigido

Relato da validação no app consumidor (smarza/ng-smz#101); a versão também acompanha as correções do kit e do layout:

- **Textos do kit em inglês depois da troca para `<app-layout>`** (painel de filtro da tabela com "Match All", "Starts with", "Add Rule", "Clear"): quem chamava `PrimeConfigService.init()` era o `smz-ui-outlet` dos layouts do core. Agora `NgxSmzUiModule.forRoot` chama na inicialização (`ENVIRONMENT_INITIALIZER`), e a tradução do `SmzUiBuilder`, os modos de filtro e os filtros próprios do core valem sem layout. `init()` só regrava os mesmos valores: apps e layouts antigos que ainda o chamam não veem diferença. `PrimeConfigService` passa a obter `SmzFilterService` por `inject()` (o construtor não recebe mais parâmetro). `LayoutUiActions.Initialize` continua manual e não é necessário com a casca nova (ver `docs/design-system/migracao-layout.md`, passo 3).

### 21.10.0-next.30 — editor de tema e tema de usuário final (smarza/ng-smz#100)

### Adicionado

- **Editor de tema**, ligado por `SmzUiBuilder.enableThemeEditor(options)`. Fica desligado em produção, a menos que a opção peça o contrário, e o código só é baixado quando o painel abre. O painel edita os tokens das três camadas (primitivos, semânticos e de componente) com o resultado aplicado ao app na hora:
  - árvore de tokens com busca por caminho, componente e valor, e controles por tipo (cor com referência a outro token e alfa, tipografia, raio, sombra, borda, duração);
  - modo claro e escuro, densidade, escala e prévia do app ou da galeria;
  - inspetor, que aponta um elemento da página e lista os tokens da parte (`data-smz-part`);
  - verificador de contraste AA dos pares declarados no catálogo e gerador de paleta de 11 tons;
  - alterações contra o tema base, histórico com desfazer e refazer, restauração por token, por grupo e geral, e galeria de presets;
  - exportar como arquivo `defineSmzTheme` só com o que mudou, JSON do `smz-theme apply`, DTCG e variáveis CSS; importar com validação contra o catálogo;
  - rascunho guardado no `localStorage` e gravação direta no arquivo de tema pela File System Access API. Onde ela não existe, o painel mostra o comando `npx smz-theme apply`.
- **Tema de usuário final**: `SmzUiBuilder.enableEndUserTheme({ tokens, claim, store })` oferece ao usuário do app um painel restrito aos tokens liberados. A escolha é guardada por um `SmzThemeStore` (há uma implementação em `localStorage`; o app pode fornecer a sua, por exemplo com API), uma cor que deixa um par abaixo de AA é recusada ou pede confirmação, e há restauração do padrão. Os valores valem para o modo em tela.
- Tokens `themeEditor.*` para a aparência do painel e entrada `smz-theme-editor` na galeria de referência.
- **Botão Cancelar dos diálogos pelo tema**: sem `builtInButtons.cancelClass`, o rodapé do diálogo (`SmzDialogBuilder`, presets) lê `defaults.dialog.cancelButtonVariant` (padrão `'outlined'`) e `defaults.dialog.cancelButtonSeverity` (sem padrão: vale a severidade padrão do botão) do arquivo de tema. Um `cancelClass` definido na chamada (`.cancel().setClass(...)`), no preset ou em `setDialogsConfigManually` continua decidindo sozinho. Cena `cancel-theme` na entrada `smz-dialogs` da galeria.

### Alterado

- O padrão `cancelClass: 'p-button-outlined'` saiu do `SmzDialogBuilder`, da configuração padrão de `setDialogsConfigManually` e do preset `CriticalConfirmation`: o mesmo visual agora vem de `defaults.dialog.cancelButtonVariant`. Só muda para o app que define um `cancelClass` global e usa o preset `CriticalConfirmation`: o preset deixou de trocar essa classe por `p-button-outlined`.

### 21.10.0-next.29 (smarza/ng-smz#99)

### Depreciado

- **Aviso em desenvolvimento nos layouts `athena`, `new-athena` e `hephaestus`**: na primeira vez em que um deles é criado em modo de desenvolvimento, o console avisa que o layout sai na 22.0 e aponta para `<app-layout>` do `@ngx-smz/layout` e para o guia `docs/design-system/migracao-layout.md`. Nada muda em produção.

### 21.10.0-next.28 — módulos do core em tokens de componente (smarza/ng-smz#98)

### Adicionado

- **Tokens de componente dos módulos do core**: tabelas (`table.*`, incluindo linha ímpar, par, sob o ponteiro e selecionada, cabeçalho, caption, paginador e página atual), easy-table, árvore com detalhes, diálogos dinâmicos e painel ancorado, formulários, export dialog, dock, mensagens, notificações, faqs, cards, documentos, comentários, timeline, info-date, svg, access, gráficos, gauge e login. O padrão de cada token reproduz o valor que estava fixo.
- **Gráficos**: eixo, grade e legenda leem tokens `chart.*`; as paletas do `ColorPallete` são primitivos do tema.
- Página do `smz-comments` na galeria de referência com a conversa de exemplo.

### Alterado

- **Sem mudança visual nas telas conferidas pela galeria**, fora o que está em "Corrigido" e nesta lista.
- **Cores que passam a seguir o tema** (antes fixas na paleta do Tailwind, em estados que a galeria não captura): mensagens de validação da lista editável e da célula editável da tabela (`form.error.color`), ícone de excluir do campo de arquivo (`danger`), aviso de limite da lista (`primary`), ícones de ligado e desligado das colunas booleanas geradas a partir de um formulário (`success` e texto sutil), título de grupo do seletor de autocomplete (`primary`, peso `form.groupTitle.fontWeight`), fundo da caixa de arquivo ao arrastar e do ícone de arquivo genérico (`surface.3`) e nó de árvore não selecionável (`opacity.disabled`, 0,5 no lugar de 0,6).
- **Entradas `valueFontColor` e `minMaxFontColor` do gauge** deixam de ter `#000000` como padrão. Elas nunca tiveram efeito: a cor do texto vem dos tokens `gauge.value.fill` e `gauge.minMax.fill`.
- **Preset Tailwind do core**: sai a escala `surface-50`…`surface-900`, que colidia com a do preset do kit (com os dois presets, a do kit já era a que valia). O vocabulário herdado (`bg-surface-a`, `text-text-color`, `bg-primary-color`…) e a opção `important: true` continuam e ficam marcados para sair na 22.0. A remoção do `important` foi testada e muda quase todas as telas, por isso não entra antes.

### Removido

- **Regras de estilo que não alcançavam mais nenhum elemento** desde a saída do PrimeNG: `dock.scss` e `smz-trees.scss` (os arquivos continuam publicados, vazios), regras `.p-dock*`, `.p-picklist*`, `.p-timeline*`, `.p-treenode*`, `.p-listbox*`, `.ui-*` e `p-fileupload` de `smz-general-styles.scss`, `smz-tables.scss` e das folhas dos componentes, e a maior parte da folha do Semantic UI usada pelo `smz-icon-message` (ficam só as regras do bloco com ícone). Também saem `.smz-button-success` e o bloco de empilhamento por `@media` de `smz-tables.scss`, que não casavam com a marcação atual.
- `dynamicdialog/dialog.scss`, que nenhum componente referenciava.
- Conteúdo de exemplo fixo do modo mobile do easy-table (o modo nunca foi ligado pelo builder).

### Corrigido

- **Linha selecionada da tabela não recebia destaque**: a classe de seleção nunca era aplicada à linha do `smz-ui-table`. Agora a linha marcada por checkbox ou radio recebe `p-datatable-row-selected` e os tokens `table.row.selected.*`.
- **Tabela `extra-small` renderizava como `small`**: as regras miravam as classes de tamanho no elemento errado.
- **Comentários não renderizavam o conteúdo dos nós** (`smz-comments`): faltava a diretiva de template do kit no módulo.
- Marcador de passo do guia e placeholder do arrastar usavam `border-1`, classe que não existe no Tailwind.

### Depreciado

- Layouts `athena`, `new-athena` e `hephaestus`, `theme-manager`, `SmzContentTheme`/`SmzContentThemes`, `ColorSchemaDefinition`/`SmzColorSchemas` e as folhas `layouts/smz-theme-*.scss`, `extras/colors.scss`, `extras/dividers.scss`, `pages/app-exceptions.scss`, `smz-ui.scss`, `smz-contents.scss` e `dialogs/responsive.scss`: ficam fora do contrato de tema (ADR 0001), marcados com `@deprecated`, e saem na 22.0. Ainda sem aviso em tempo de execução.

### Adicionado

- **Design System / galeria do core (smarza/ng-smz#97)**: a galeria de referência (`SMZ_DESIGN_SYSTEM_GALLERY_ROUTES`) ganhou uma página para cada módulo com interface do core: tabelas, diálogos, formulários, mensagens, árvores, cards, faqs, notificações, documentos, comentários, timeline, gráficos, gauge, login e os demais. Outras libs e o próprio app registram as suas páginas pelo token `SMZ_GALLERY_ENTRIES` (multi). Cenas que abrem um overlay dentro de tabela ou árvore esperam o alvo aparecer antes de clicar.
- **Design System / arquivo de tema (smarza/ng-smz#96)**: `SmzUiBuilder.setTheme(tema)` recebe o arquivo de tema do app (`defineSmzTheme` do ui-kit) e o `NgxSmzUiModule.forRoot` o aplica na inicialização. Sem `setTheme` nada muda. Detalhes do contrato no `CHANGELOG.md` da raiz (`21.10.0-next.26`).
- **Design System / galeria de referência (smarza/ng-smz#96)**: `SMZ_DESIGN_SYSTEM_GALLERY_ROUTES` monta em qualquer rota do app uma página por componente com variantes e estados, para conferir o tema do app. `SMZ_GALLERY_ENTRIES` permite ao app registrar entradas próprias; `SmzGalleryCaseComponent` e `SmzGallerySectionComponent` são os blocos de montagem.

- **Toasts / novo `ui-toast` (smarza/ng-smz#85)**: os toasts de `ToastActions.*` e `ToastService` ganham barra de progresso, ícone por severidade, animação de entrada/saída e pausa com o mouse ou o foco sobre a pilha (detalhes do componente no `CHANGELOG.md` da raiz). Novos campos opcionais em `rbkUtils.toastConfig`: `showProgress`, `pauseOnHover`, `maxVisible`, `groupDuplicates` e `lifeBySeverity`; `SmzUiBuilder.setToastDefaults({...})` mescla com o `toastConfig`. `ToastService.loading('Gerando Excel...')` devolve um handle com `success()`/`error()`/`update()`/`close()`. `ToastActions.Custom` aceita `action: { label, callback }`, `showProgress` e `pauseOnHover` na mensagem. **Mudanças de comportamento padrão**: aviso e erro ficam 8s na tela (`lifeBySeverity: { warn: 8000, error: 8000 }`; sucesso e informação seguem o `life`, 5s); no máximo 5 toasts visíveis por vez; mensagem idêntica a uma ainda visível vira contador (`×2`) em vez de empilhar; sucesso e informação passam a ser `role="status"` (aviso e erro continuam `role="alert"`).
- **Tooltip / padrões globais (smarza/ng-smz#88)**: `SmzUiBuilder.setTooltipDefaults({ variant, arrow, showDelay, hideDelay, warmupWindow, tooltipEvent, position })` define os padrões do `smzTooltip` do ui-kit para o app inteiro. O tooltip de "múltiplos erros" do `smz-validation-messages` passa a usar `tooltipSeverity="danger"`. **Mudança de comportamento padrão**: os tooltips da lib (tabelas, árvores, forms, dialogs, topbar, notificações, cards) agora também abrem no foco por teclado, porque o padrão de `tooltipEvent` no ui-kit passou de `'hover'` para `'both'`. `appTooltipTouchSupport` continua funcionando (e deixa de ser necessário para toque: toque longo abre o tooltip).
- **Troca de tenant / manter a rota atual**: `.allowTenantSwitching().keepRouteOnTenantSwitch()` no builder de login faz a troca de tenant recarregar a página mantendo a rota atual, em vez de voltar para a raiz (`authenticatedRoot`). Padrão `false` (sem mudança de comportamento). Rotas que dependem de dados do tenant anterior ficam a cargo do app consumidor.
- **`smz-ui-table` / pesquisa por palavras soltas (smarza/ng-smz#75)**: `.setGlobalFilterMode('allWords')` (depois de `enableGlobalFilter()`) divide o termo digitado por espaços e exige que **cada palavra** apareça em pelo menos um campo pesquisável da linha, em qualquer ordem (E entre palavras, OU entre campos; sem acento e sem diferenciar maiúsculas). Um termo de uma palavra continua como substring. Padrão segue `contains` (sem mudança de comportamento). No filtro de coluna de texto, `.setFilterAllWords()` aplica a mesma regra à célula (esconde o seletor de modo). Novo modo de filtro registrado `containsAllWords`, e `caption.globalFilter.matchMode` / `filter.matchMode` nos modelos. Funciona com campos derivados (`setFilterableData`) e com a persistência do viewport.
- **`smz-ui-cards` / Pesquisa Global**: `setGlobalFilterProperties(...)` informa quais dados do item a busca considera, inclusive em flip card e card com conteúdo próprio. `hideGlobalFilter()` esconde só o campo. Sem caminhos configurados, digitar não filtra a lista. Textos marcados com `enableGlobalFilter()` continuam entrando na mesma busca.

### Corrigido

- **`ToastService` / código morto**: removida a tentativa antiga de progresso (`initializeProgressOptions`, `startProgressTimer`, `finalizeMessage`, o método de teste). O serviço injetava `showProgress`, `progress`, `tick` etc. em toda mensagem sem que ninguém lesse.
- **Forms / linked dropdown sem valor padrão (smarza/ng-smz#86)**: `SmzFormsDropdownService` voltou a tratar `defaultValue: undefined` como "sem valor padrão". Na 17 a comparação era `== null`; a limpeza de lint trocou por `=== null`, e o linked dropdown (e o linked multiselect) com `defaultValue` indefinido deixou de ser limpo quando o pai emitia. Efeitos da regressão: o `statusChanges` do formulário não era mais emitido depois da carga, então um `customBehavior` com `runCustomFunctionsOnLoad: false` só rodava na primeira edição do usuário, e trocar o pai mantinha no filho um valor que não existe nas opções novas. Quem adotou o contorno `runCustomFunctionsOnLoad: true` pode mantê-lo ou removê-lo.
- **`smz-input-list` (controle LIST) / botões ausentes (smarza/ng-smz#81)**: o `NgxSmzFormsModule` não importava o `SmzTemplateDirective`, então os templates `header`, `item` e `footer` não eram aplicados e a lista aparecia sem os botões de adicionar, editar, remover, mover, ordenar e limpar. O mesmo valia para os templates do `smz-input-tree`.
- **`smz-input-list` / edição inline (`editMode: 'inline'`)**: Enter confirma a edição quando o valor é válido e não vaza mais para o formulário externo nem para o `confirmOnEnter` do dialog; setas ↑/↓ deixam de tirar o foco do input; o lápis abre o editor mesmo sem um clique anterior na linha (inclusive acionado pelo teclado).

- **`smz-input-list` / descartar alterações**: `undoChanges()` (e qualquer mudança externa do valor do controle, como limpar ou `updateInputValue`) passa a atualizar a lista exibida. Antes o controle era restaurado mas a lista continuava com os itens descartados, e a edição seguinte os gravava de volta. `CONTROL_FUNCTIONS[LIST].clear` grava `[]` em vez de `''`.

[21.10.0-next.16] - 2026-10-23

### Corrigido

- **Toasts (`ToastService`, `ToastActions.*`) / contraste**: o `ui-toast` do ui-kit passa a ter fundo opaco e texto em `ui-fg` (contraste ≥ 4.5:1 em todas as severidades, tema claro e escuro). O toast de alerta (warn) tinha texto laranja sobre fundo laranja translúcido (~1.9:1). Sem mudança de API; a causa estava na lib, não no CSS do consumidor (ng-smz#66).

[21.10.0-next.17] - 2026-10-23

### Adicionado (smarza/ng-smz#65)

- **Tabela / rodapé de totais**: `useSubTotal(options?)` no builder de coluna agora renderiza uma linha de rodapé na `smz-ui-table` com o agregado da coluna sobre os itens filtrados (todos, não só a página). `options`: `aggregate` (`'sum'` padrão, `'avg'`, `'count'`, `'min'`, `'max'`), `compute(items)`, `format(value)`, `label`, `styleClass`. Colunas de moeda formatam como `R$ 1.234,50`. `useSubTotal()` não exige mais `enableExportToExcel()` e continua marcando `hasSubTotal` para a exportação. Novo `setFooterLabel('Total')` na coluna (texto estático no rodapé). Funções puras exportadas: `computeFooterValue`, `formatFooterValue`, `hasFooter`.
- **Tabela / só rodapé**: `SmzTableBuilder.footerOnly()` esconde as linhas do corpo e a paginação e mantém cabeçalho + rodapé (tabelas-resumo).
- **Tabela / seleção por linha**: `setRowSelectable((item) => boolean)` desabilita o checkbox/radio das linhas (e o "selecionar todos" as ignora).
- **Tabela / seleção única**: `allowSingleSelection(callback?)` usa radio por linha; o callback e o output `selectionChange` recebem o item (ou `null`).
- **Tabela / limpar seleção**: `new SmzTableSelectionHandle()` + `builder.useSelectionHandle(handle)`; `handle.clear()` limpa a seleção (e dispara o callback), `handle.selection` lê a atual. O componente também expõe `clearSelection()`.
- **Dialog / ordem dos botões custom**: `buttons().customButtonsOrder('first' | 'last')`, no lugar de atribuir `dialog.customButtonsOrder` depois do `build()`.

### Fora de escopo

- Paginação alternável em tempo de execução (item 4 do issue): não incluída; `usePagination()` continua sendo decidido no builder.

[21.10.0-next.15] - 2026-10-22

### Adicionado

- **Dialog / botões custom do rodapé**: `SmzDialogCustomButton.icon` e `SmzDialogCustomButtonBuilder.setIcon('fa-solid fa-plus')` renderizam o ícone antes do rótulo.
- **Dialog / espaçamento do rodapé**: o gap entre botões do rodapé agora é a variável CSS `--smz-dialog-footer-gap` (padrão `0.5rem`, igual ao `gap-2` anterior). Ex.: `:root { --smz-dialog-footer-gap: 1rem; }`.

[21.10.0-next.14] - 2026-10-22

### Corrigido

- **`smz-form-group` / `statusChanges`**: `getData()` passa a refletir `hasChangesFromInitialState` em `hasUnsavedChanges` (antes era sempre `false` nas respostas montadas fora de `updateHasChanges()`). O payload de `statusChanges` e o `smz-ui-form-submit` (Salvar/Desfazer) agora enxergam a alteração do formulário, e `undoChanges()` volta a `false`.

[21.8.2] - 2026-11-09

### Corrigido

- **`smz-forms` / Visibilidade**: a cascata de visibilidade agora funciona em N níveis. Esconder um campo (ou grupo) esconde também os campos que dependem dele, e reexibir restaura a cadeia. A visibilidade inicial considera campos `RADIO`, e dependências circulares são ignoradas para evitar loop infinito (issue #77).

[21.8.1] - 2026-10-23

### Adicionado

- **`smz-ui-cards` / Pesquisa Global**: `setGlobalFilterProperties(...)` informa quais dados do item a busca considera, inclusive em flip card e card com conteúdo próprio. `hideGlobalFilter()` esconde só o campo. Sem caminhos configurados, digitar não filtra a lista. Textos marcados com `enableGlobalFilter()` continuam entrando na mesma busca.

[21.8.0] - 2026-10-11

### Alterado

- **`smz-ui-table` / colunas `custom`, `icon` e `dataTransform`**: o callback de `dataTransform` e de `setFilterableData` recebe o tipo da propriedade a partir do nome literal do campo e de `TData`, inclusive em caminhos aninhados. Tabela sem tipo, campo vindo de `nameof` ou de uma variável `string`, e um nome que não existe na linha continuam com o valor aberto (`any`). Um callback que anota um tipo diferente da propriedade passa a falhar na compilação.

[21.7.2] - 2026-10-11

### Corrigido

- **`smz-ui-table` / filtro global**: colunas com `globalFilterField` dedicado (por exemplo `_filterable_number`, gravado por `setFilterableData`) passam esse caminho em `globalFilterFields`. O PrimeNG passa a ler o valor normalizado com `resolveFieldData`, então uma busca por `308124` encontra o dado filtrável de um número exibido como `308.124`.

[21.7.1] - 2026-10-11

### Corrigido

- **`smz-input-list-batch-crud` / NG0912**: o selector deixa de coincidir com `smz-input-list-dialog-crud`, evitando a colisão de component ID entre `InputListBatchCrudComponent` e `InputListDialogCrudComponent`.

[21.7.0] - 2026-08-24

### Adicionado

- **Autenticação / `returnToAttemptedRoute()`**: após um login remoto bem-sucedido, a lib pode devolver o usuário à rota interceptada pelo `RbkAuthGuard` (path, query e fragment), em vez de sempre ir para `authenticatedRoot`. Opt-in no builder; `authenticatedRoot` continua como fallback. A URL tentada fica em `sessionStorage` para sobreviver a round-trips SSO.

[21.6.1] - 2026-08-19

### Corrigido

- **`smz-ui-tree` / expandir e colapsar**: os botões da toolbar (`useTreeExpandButtons` / `useNodeExpandButtons`) voltam a atualizar a árvore. O PrimeNG 21 Tree é OnPush e ignorava a mutação in-place de `node.expanded`.
- **`smz-ui-tree` / selecionar tudo e limpar seleção**: novos botões na toolbar via `useTreeSelectionButtons()` para facilitar testes e fluxos de seleção em árvores.

[21.6.0] - 2026-08-14

### Adicionado

- **`SmzDialogBuilder.withDialogTestId`**: define `dialogTestId` e expõe `data-testid` hierárquicos no shell do diálogo (`{id}`, `{id}-confirm`, `{id}-close`, …). Botões custom/topbar aceitam `withTestId`.
- **`SmzTableBuilder.withTableTestId`**: define `tableTestId` e expõe `data-testid` hierárquicos na tabela (`{id}`, `{id}-search`, `{id}-column-{field}`, `{id}-row-{id}`, `{id}-cell-{id}-{field}`, `{id}-row-menu-{id}`, …). Botões de caption aceitam `withTestId`.

Guia E2E (catálogo de suffixes, builders e locators): [`docs/e2e-test-ids.md`](docs/e2e-test-ids.md).

[21.5.4] - 2026-08-03

### Corrigido

- **`smz-form-group` / `setVisibilityFunction`**: ao aplicar presets de `controlTypes` (ex.: `DROPDOWN`), `mergeClone` serializa com JSON e removia callbacks/`signals`. `visibilityFunction`, `warningFunction`, `dataDependency` e tooltips/popover passam a ser restaurados após o merge; `markForCheck` quando a visibilidade muda.

[21.5.3] - 2026-07-29

### Corrigido

- **`smz-comments` / data do comentário**: suporte a `lastUpdated` e `timestamp` (ordem `lastUpdated` → `timestamp` → `date`) na renderização e na ordenação, compatível com APIs antigas e novas.

[21.5.2] - 2026-07-27

### Corrigido

- **`peerDependencies`**: ranges de `@angular/*`, `@ngxs/*` e `primeng` restringidos a `>=21.0.0 <22.0.0`, evitando que o npm resolva PrimeNG 22 (que exige `@angular/cdk@^22`) em apps Angular 21.

[21.5.1] - 2026-07-27

### Corrigido

- **`NgxSmzFaqsModule` / busca**: migração do markup legado (`div.p-inputgroup` / `span.p-inputgroup-addon`) para os componentes PrimeNG 21 `p-inputgroup` e `p-inputgroup-addon`, restaurando o layout horizontal do campo de busca.
- **`NgxSmzFaqsModule` / accordion**: cada painel passa a usar `value` único (`item.id`), conteúdo envolvido em `p-accordion-content` e suporte a `[multiple]="true"`, corrigindo abertura sincronizada de todos os itens e o colapso via chevron.
- **`smz-faqs` / tema**: fallbacks CSS para tokens Aura (`--p-surface-0`, `--p-primary-color`, etc.) quando variáveis legadas Athena (`--surface-f`, `--primary-color`) não existem; botão flutuante com `z-index` corrigido.

[21.5.0] - 2026-07-08

### Adicionado

- **`smz-ui-table` / `allowRowExpansion()`**: botão na caption (label configurável) para alternar a coluna de expansão de linha, no mesmo padrão de `allowUserMultiSelection()`; callback via `setRowExpansionCallback()`.

### Corrigido

- **`smz-ui-table` / expansão de linha**: botão por linha substituído de `p-toggleButton` por `pButton` icon-only (chevron), corrigindo renderização visual com ícones Font Awesome; estilo `.smz-table-row-expansion-toggle` em `smz-tables.scss`.

[21.4.3] - 2026-07-01

### Corrigido

- **`smz-ui-table` / tamanhos**: integração com o input **`size`** do PrimeNG Table (`small` / `large`); classes de densidade (`p-datatable-xs`, `p-datatable-sm`, `p-datatable-lg`) aplicadas via **`[class]`** em vez de **`[styleClass]`**; estilos SCSS de **`sm`** e **`xs`** reativados em `smz-tables.scss`.

[21.4.2] - 2026-06-26

### Corrigido

- **`AuthenticationService`** e **`AuthorizationService`**: leitura de `endpointsRoutes` via `GlobalInjector.config` em vez de `inject(NgxSmzUiConfig)`, eliminando **NG0201** na inicialização (`NgxSmzUiConfig` não é provider Angular; alinhado a `AuthService` e `BaseApiService`).

[21.4.1] - 2026-06-26

### Adicionado

- **`@ngx-smz/core` / authorization**: rotas HTTP de authorization centralizadas em `rbkUtils.authorization.endpointsRoutes` (`AuthorizationEndpointsRoutes`), com defaults em `DEFAULT_AUTHORIZATION_ENDPOINTS_ROUTES` e helper `buildAuthorizationEndpointsRoutes`.
- **`@ngx-smz/core`**: helper compartilhado `buildServerApiUrl` para montagem `serverUrl + rota` (usado por authentication e authorization); `buildAuthenticationUrl` permanece como alias **deprecated**.
- **`SmzUiAuthorizationBuilder`**: `setEndpointRoute(key, route)` e `overrideAuthorizationUrl(path)` para customização de rotas de authorization (claims, roles, users, tenants).

### Alterado

- **`AuthorizationService`**: deixa de concatenar o prefixo fixo `api/authorization`; monta URLs a partir de `authorization.endpointsRoutes` via `buildServerApiUrl`.
- **`AuthenticationService`**, **`AuthService`** e **`AuthInterceptor`**: passam a usar `buildServerApiUrl` internamente (comportamento de URL inalterado).

Os valores padrão das rotas de authorization permanecem equivalentes ao comportamento anterior (ex.: `api/authorization/users/set-roles`).

#### Migração (consumidores — authorization)

1. Atualizar `@ngx-smz/core` para `21.4.1+`.
2. Via builder — override pontual ou prefixo comum:

   ```typescript
   .authorization()
     .setEndpointRoute('updateUserRoles', 'api/authentication/user/set-roles')
     .setEndpointRoute('addClaimsToUser', 'api/authentication/user/add-claims')
     .overrideAuthorizationUrl('auth')  // troca todas as rotas de authorization
   ```

[21.4.0] - 2026-06-26

### Adicionado

- **`@ngx-smz/core` / autenticação**: rotas HTTP de autenticação centralizadas em `rbkUtils.authentication.endpointsRoutes` (`AuthenticationEndpointsRoutes`), com defaults em `DEFAULT_AUTHENTICATION_ENDPOINTS_ROUTES` e helpers `buildAuthenticationUrl` / `buildAuthenticationEndpointsRoutes` (exportados em `@ngx-smz/core`).
- **`SmzUiAuthenticationBuilder`**: `setEndpointRoute(key, route)` para override pontual de uma rota.
- **`SmzUiAuthenticationLoginBuilder`**: `overrideAuthenticationUrl(path)` passa a atualizar **todos** os endpoints de autenticação (não só login e refresh-token).

### Alterado (breaking)

- **`NgxRbkUtilsConfig`**: removidos `authentication.login.url` e `authentication.refreshToken.url`; as URLs passam a vir de `authentication.endpointsRoutes.login` e `authentication.endpointsRoutes.refreshToken`. Comportamento HTTP de login/refresh (loading, error handling, `responsePropertyName`, etc.) permanece em `authentication.login` / `authentication.refreshToken`.
- **`AuthenticationService`**: deixa de concatenar o prefixo fixo `api/authentication`; monta URLs como `serverUrl + rota completa` a partir de `endpointsRoutes`. Removidos `login()` e `refreshToken()` (fluxo de login/refresh continua em `AuthService`).
- **`AuthService`** e **`AuthInterceptor`**: leem login/refresh de `endpointsRoutes` via `buildAuthenticationUrl`.

Os valores padrão das rotas permanecem equivalentes ao comportamento anterior (ex.: `api/authentication/login`, `api/authentication/user/register`).

#### Migração (consumidores — autenticação)

1. Atualizar `@ngx-smz/core` para `21.4.0+`.
2. Substituir config manual que usava `login.url` / `refreshToken.url`:

   ```typescript
   authentication: {
     endpointsRoutes: {
       login: 'api/auth/login',
       refreshToken: 'api/auth/refresh-token',
       // demais rotas apenas se customizadas
     },
   }
   ```

   Rotas devem ser **somente path** (sem `serverUrl` / `authenticationApi`).

3. Via builder — override pontual ou prefixo comum:

   ```typescript
   .authentication()
     .setEndpointRoute('register', 'api/v2/auth/signup')
     .login()
       .overrideAuthenticationUrl('auth')
   ```

[21.3.0] - 2026-05-29

### Alterado (breaking)

- **`@ngx-smz/core` / `smz-documents`**: exportação PDF via `html2pdf.js` passa a usar **import de módulo** (`import html2pdf from 'html2pdf.js'`) em vez de variável global `window.html2pdf`. **Não** é mais necessário (nem suportado como setup padrão) carregar `html2pdf.bundle.js` em `angular.json` → `scripts`.
- **Peer dependencies** mínimas atualizadas: `html2pdf.js >=0.14.0`, `jspdf >=4.0.0` (alinhado a `html2pdf.js@0.14.x`, que corrige vulnerabilidades XSS da série 0.10.x e usa `jspdf ^4.0.0`).

#### Migração (consumidores)

1. Atualizar `@ngx-smz/core` para `21.3.0+`.
2. Atualizar dependências do projeto:
   ```json
   {
     "html2pdf.js": "^0.14.0",
     "jspdf": "^4.2.0"
   }
   ```
3. **Remover** de `angular.json` → `architect.build.options.scripts`:
   ```json
   "node_modules/html2pdf.js/dist/html2pdf.bundle.js"
   ```
4. Adicionar (ou manter) em `allowedCommonJsDependencies` do `@angular/build`:
   ```json
   [
     "html2pdf.js",
     "html2canvas",
     "jspdf",
     "dompurify",
     "canvg",
     "raf",
     "core-js",
     "rgbcolor"
   ]
   ```
5. `npm install` (ou `pnpm install`) + `ng build` — o aviso esbuild `duplicate-case` em `angular:script/global:scripts.js` (causado por `html2canvas` inline no bundle) deixa de aparecer nos scripts globais.

A API pública (`SmzDocumentBuilder`, renderer `'html2pdf' | 'jspdf'`, `html2pdfOptions`, `setQuality`, etc.) permanece inalterada.

[21.2.2] - 2026-05-26

### Corrigido

- **`@ngx-smz/core` / `smz-tables`**: `@for` de colunas e ações usa chaves estáveis (`col.field`, `action.label`, etc.) em vez de `track` por identidade de objeto, eliminando o aviso **NG0956** quando o pipe `tableContext` recria o contexto após `updateColumnsVisibility`.

[21.2.1] - 2026-05-26

### Corrigido

- **`@ngx-smz/core` / `smz-tables`**: restauração de viewport persistido deixa de exibir a lista completa antes de aplicar filtros, ordenação e paginação — a tabela permanece oculta (`isViewportInitializing`) até `initializeState()` concluir; sort, paginação e busca global são pré-hidratados no `build()` / `ngOnInit` quando há dados salvos.

[21.2.0] - 2026-05-25

### Adicionado

- **`@ngx-smz/core` / `smz-tables`**: persistência de viewport passa a incluir **paginação** (página atual e tamanho de página) em `SmzTableViewportStateData`, além de filtros, ordenação e visibilidade de colunas; suporta `usePersistenceGlobally`, `usePersistenceByUser` e `useManualPersistence`.

### Corrigido

- **`@ngx-smz/core`**: `SmzFormConditionalTooltipBuilder` volta a atribuir o `WritableSignal` de `warning` em `withStyleClass` e `withPosition` (alinhado a `SmzFormCustomTooltipBuilder`) em vez de `update()`, evitando **NG0600** quando a cadeia do builder roda durante um `computed` (ex.: form config derivado reativamente).
- **`@ngx-smz/core` / `smz-tables`**: restauração de viewport não grava estado parcial no `localStorage` durante a inicialização da tabela (`isRestoringViewport`); sort vazio (`field: null`) deixa de resetar a página ao restaurar paginação persistida.

[21.1.21] - 2026-05-14

### Corrigido

- **`@ngx-smz/core`**: `extractRfc9110ProblemDetails` não adiciona detalhes de validação ao array de mensagens de erro.

[21.1.20] - 2026-05-14

### Notas

- **`@ngx-smz/core`**: **21.1.20** publicada alinhada à **`@ngx-smz/layout`**; sem mudanças funcionais na biblioteca **core** listadas neste intervalo — ver [`../ngx-smz-ui-layout/CHANGELOG.md`](../ngx-smz-ui-layout/CHANGELOG.md) para o pacote de layout.

[21.1.19] - 2026-05-14

### Adicionado

- **`@ngx-smz/core`**: **`SmzFormConditionalTooltipBuilder`** adiciona **`withTestId`** para definir o **`data-testid`** do elemento.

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

[19.6.1] - 2026-02-05

### Corrigido

- Correção do erro ao tentar parsear um blob que não é um JSON.

[19.6.0] - 2026-02-05

### Atualizado

- @ngx-smz/layout e @ngx-smz/core agora possuem a mesma versão.
- A flag `useLegacyThemeManager` foi removida do pacote @ngx-smz/core.

*Versões anteriores a **19.6.0** (incluindo era Angular 21 alpha e pacotes 19.x): ver [`docs/CHANGELOG-legacy-unified.md`](../../docs/CHANGELOG-legacy-unified.md).*
