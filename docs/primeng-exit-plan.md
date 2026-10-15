# Plano: remover a dependência do PrimeNG

## Contexto

- As próximas versões major do PrimeNG deixam de ser open source (PrimeUI, licença comercial). Releases já publicadas continuam MIT.
- A lib está em `primeng ^21.0.0`. Não há urgência legal, mas há um prazo: sem atualizações depois da 21.x.
- Escopo medido: ~260 arquivos em `ngx-smz-ui`, ~22 em `ngx-smz-ui-layout`, ~40 nos apps (`demos`, `overview`, `playground`, `athena`, `hephaestus`, ...), ~60 módulos `primeng/*`.

## Branch

Todo o plano é executado no branch `feat/primeng-exit`, criado a partir da `main`. Nenhuma fase é feita direto na `main`.

## Decisões

1. Sem bibliotecas externas de componentes. Permitido: Angular e `@angular/cdk`.
2. Nova lib só de componentes (`@ngx-smz/ui-kit`, nome provisório). A `ngx-smz-ui` (core) passa a depender dela e os componentes antigos recebem `@deprecated` aos poucos.
3. Os builders da core mantêm a API pública. Por dentro, passam a renderizar componentes do ui-kit.
4. Estilo apenas com Tailwind (v3.4 hoje), sem CSS próprio nos componentes. Classes só com nomes semânticos (`bg-primary`, `rounded-control`, `h-control`), nunca cores cruas.
5. Tema = um arquivo de variáveis CSS + um preset Tailwind que as mapeia. Um tema global por app (sem escopo por elemento). Plugar = importar o arquivo; desplugar = remover o import e cair nos valores padrão.

## Status

- **Fase 0: concluída.** `primeng 21.1.3`, `@primeuix/themes 2.0.3`, `primeicons 7.0.0`, `primeflex 4.0.0` e `tailwindcss-primeui 0.6.1` fixados sem `^` (`package.json`, `package-lock.json`, `pnpm-lock.yaml`).
- **Fase 1: concluída.** Projeto `projects/ngx-smz-ui-kit` (`@ngx-smz/ui-kit`) com preset Tailwind, tema padrão (claro e escuro), `smzVariants`, `SmzTemplateDirective`, tipos próprios (`SmzMenuItem`, `SmzTreeNode`, `SmzFilterMetadata`/`SmzFilterMatchMode`) e `smzButton`. Página de prova de conceito em `demos` (`/ui-kit`). Catraca contra novos imports do Prime: `npm run check:primeng` (baseline em `scripts/primeng-baseline.json`).
- **Fase 2: concluída** (componentes criados e usos migrados na core, no layout e nos apps; build de kit/core/layout e e2e de demos e harness verdes, 165 testes). O texto abaixo descreve o que foi entregue; o item "Falta" já foi resolvido, exceto a decisão da fonte de ícones.
- **Fase 2 (detalhe):** No kit: `smzButton` (agora componente com `label`, `icon`, `iconPosition`, `rounded`, `loading`), `smzTooltip`, `smzRipple`, `smzInputText`, `smzTextarea`, `smz-checkbox` (booleano e grupo), `smz-radio-button`, `smz-toggle-switch`, `smz-badge`, `smz-tag`, `smz-divider`, `smz-skeleton`, `smz-progress-bar`, `smz-message`, `smz-icon`. Demonstrados em `/ui-kit` no `demos`.
- **Falta na Fase 2:** trocar os usos na core, no layout e nos apps (`pButton` 47 arquivos, `pTooltip` 27, `pInputText` 20, `pRipple` 15, ...) e decidir a fonte de ícones (hoje `smz-icon` e `icon=""` aceitam qualquer classe, como `pi pi-*`; a core já traz o Font Awesome Free).
- **Fase 3: concluída** (overlays). No kit: `SmzDialogService`/`SmzDialogRef`/`SmzDialogConfig` e `ui-dialog` (CDK Overlay), `ui-drawer`, `ui-popover`, `ui-menu` (popup, inline e `showAt`), `ui-toast` com `SmzMessageService`, `ui-toolbar`, `ui-block-ui`, `smzAutoFocus` e as utilidades `SmzDomHandler`, `SmzObjectUtils`, `SmzZIndex`, `smzUniqueId`. Os forks de menu e toast saíram da core; o dialog fork (`dynamicdialog`) agora usa só utilidades do kit. As páginas de exemplo do layout (`pages/`, código não exportado nem usado, da época do Sakai) foram removidas.
- **Fase 4: concluída** (formulários ricos). No kit: `ui-select`, `ui-multi-select`, `ui-select-button`, `ui-listbox`, `ui-input-number`, `ui-date-picker`, `ui-auto-complete`, `ui-input-mask`, `ui-password`, `ui-color-picker`, `ui-icon-field`/`ui-input-icon`/`ui-input-group`/`ui-input-group-addon`, mais `SmzLocaleService` (textos e calendário localizados, alimentado pela `PrimeConfigService` a partir de `locale.translation`) e `SmzAnchoredPanel` (base dos painéis suspensos). Todos os controles de formulário herdam de `SmzValueAccessor`, que fornece `disabled` e o estado combinado de desabilitado.
- **Fase 5: concluída** (dados). No kit: `ui-tree` (seleção single/multiple/checkbox com propagação, filtro, arrastar e soltar com `validateDrop`/`accept`, menu de contexto), `ui-tree-select`, `ui-paginator`, `ui-data-view`, `ui-pick-list`, `ui-tabs` e `ui-accordion` (famílias), `ui-timeline`, `smzStyleClass`, `SmzFilterService`, `SmzTranslationKeys` e `SmzLocaleService` com `translationObserver`/`filterMatchModeOptions`. A tabela `smz-ui-table` agora roda sobre o fork próprio do `p-table` (`smz-tables/ui-table/ui-table.ts`, antes em `prime/table`, que estava sem uso), sem nenhuma dependência do PrimeNG. `PrimeTemplate`/`SharedModule` viraram `SmzTemplateDirective` e todo `pTemplate` virou `smzTemplate`. Tipos `MenuItem`/`TreeNode`/`FilterMetadata`/`Translation`... viraram os do kit (`SmzUiMenuItem`, `SmzUiTreeNode`, ...).
- **Fase 6 concluída**: sem PrimeNG no workspace (providers, presets, pacotes, lockfiles, temas estáticos e `--p-*` removidos); tema via tokens do kit (`SmzThemeService`, `theme.css` por app); tabela estilizada com tokens em `ui-table.css`. Mantido `primeicons` (fonte de ícones). Seletores `p-*` do fork da tabela mantidos (renomear é opcional).

### Notas da Fase 5

- **O fork da tabela estava incompleto:** o `prime/table/table.ts` não era usado (o módulo importava `primeng/table`) e a busca global dele nunca achava nada (caminho do campo indefinido para colunas simples). Corrigido. Foram adicionados os inputs `stripedRows` e `size`; o scroll virtual foi removido (o `smz-ui-table` não usa).
- **Seletores `p-*` do fork** (`p-table`, `pSortableColumn`, `p-columnFilter`...) foram mantidos para não reescrever os templates agora; o renomear fica para a Fase 6, junto com o estilo.
- **Classes de teste do paginador:** `.smz-paginator`, `.smz-paginator-page-selected` e `.smz-paginator-rpp` (os e2e usavam `.p-paginator*`).
- **Breaking na API pública da core:** `PrimeTemplate` e `SharedModule` não são mais exportados pela dependência; use `SmzTemplateDirective` e `smzTemplate`. Eventos do tree: `(onNodeSelect)` virou `(nodeSelect)` e assim por diante.
- Fora do kit, por não haver uso: `p-panel`, `p-togglebutton`, `p-fileupload`, scroll virtual.

### Notas da Fase 4

- **Eventos renomeados** (o lint proíbe o prefixo `on` em outputs): `(onChange)` vira `(changed)`, `(onClick)` do listbox vira `(clicked)`, `(onSelect)` do datepicker vira `(selected)` e do autocomplete `(selectedItem)`, `(onInput)` do input number e da máscara vira `(inputed)`, `(onBlur)` vira `(blurred)`, `(onPanelHide)` do multiselect vira `(panelHide)`.
- **Máscara:** `?` marca o trecho opcional (como no PrimeNG); `slotChar`, `characterPattern`, `unmask` e `autoClear` funcionam como antes.
- **Datepicker:** formato de texto no estilo jQuery UI (`dd/mm/yy`); nomes de mês e dia vêm do `SmzLocaleService`. Ainda sem navegação por teclado dentro da grade de dias, `disabledDates` e `view`/`yearNavigator`.
- **Color picker:** modelo é o hexadecimal **sem** `#`, como no PrimeNG.
- **Form group:** a validade do formulário é atualizada com debounce (`behaviors.debounceTime`, 400 ms). Clicar em Confirmar antes disso é ignorado; isso já era assim, e o Prime só escondia pela lentidão da animação do select.
- **Fora desta fase:** `p-treeselect` (depende de `ui-tree`, Fase 5) e `p-fileupload` (só havia um uso comentado).

### Notas da Fase 3

- **Breaking na API pública da core:** deixaram de existir `Toast`, `ToastItem`, `ToastModule` e `SmzToastModule` (o tipo `Message` continua, como alias de `SmzToastMessage`) e o componente `smz-menu-items`. Apps usam `<smz-ui-toast>` ou `<ui-toast>`, e `SmzMessageService` no lugar de `MessageService`.
- **Pendente de fases seguintes:** `p-contextMenu` (acoplado ao `p-tree`, Fase 5) e o `pTemplate`/`PrimeTemplate` das próprias components (acoplado aos componentes Prime que ainda existem).
- O `ui-dialog`, `ui-drawer` e `ui-popover` repassam o `data-testid` do hospedeiro para o painel.

### Notas da Fase 2

- **Ordem de build:** `ngx-smz-ui-kit` → `ngx-smz-ui` → `ngx-smz-ui-layout`. A core e o layout resolvem o kit (e o layout resolve a core) pelo `dist/` (`paths` em `tsconfig.lib.json`).
- **Seletores de elemento do kit usam o prefixo `ui-`** (`ui-checkbox`, `ui-tag`, ...) porque a core já tem `smz-checkbox` e `smz-radio-button`.
- **Vocabulário antigo continua aceito** no botão e nos componentes de exibição: `styleClass="p-button-outlined p-button-sm"` (também array ou objeto), `severity` `info/warn/help/error`, `text`/`outlined` booleanos. Consumidores e builders que passam `p-button-*` seguem funcionando.
- **Conflito de classes:** `smzMergeClasses` resolve padding, altura, arredondamento e gap entre as classes do componente e as passadas pelo consumidor (inclusive a `class` estática, lida com `smzStaticHostClass`).
- **Apps:** cada app precisa do preset e do `content` do kit no `tailwind.config.js`, e do tema e de `@angular/cdk/overlay-prebuilt.css` nos estilos. Já feito em demos, overview, playground, athena, hephaestus e e2e-builder-harness (este ganhou um `tailwind.config.js`).
- **Pré-existente:** `athena` e `hephaestus` não compilam (TS2345 em `SmzTableBuilder<UserDetails>`), com ou sem estas mudanças.
- **Testes e2e:** seletores dos testes passaram de `p-checkbox` para `ui-checkbox`, e as asserções de classe de `p-button-*` para as classes do kit.

- O tooltip usa o CDK Overlay: o app precisa incluir `@angular/cdk/overlay-prebuilt.css` nos estilos (no `demos`, em `styles.scss`).
- Controles de formulário usam `SmzValueAccessor` (base de `ControlValueAccessor`) e funcionam com `formControlName`, `formControl` e `ngModel`.
- Ainda sem equivalente: conteúdo central no `divider`, `badge` como diretiva (`pBadge`) e variações `raised` do botão.

### Aprendizados da Fase 1

- **Cores levam o prefixo `ui-`** (`bg-ui-primary`, `text-ui-fg`, `border-ui-line`). `primary` sem prefixo colide com o `tailwindcss-primeui`, que ganha do preset do kit. As demais utilidades (`rounded-control`, `h-control`, `px-control-x`, `shadow-card`, `font-ui`, `text-ui-md`) não colidem.
- **Bordas:** não combinar `border-transparent` e `border-ui-*` na mesma lista de classes, porque o Tailwind decide a ordem no CSS gerado. A cor da borda entra por variante (solid e text usam `border-transparent`; outlined usa `border-ui-<severity>`).
- **App consumidor:** adicionar o preset do kit em `presets` e as classes do kit em `content` (o Tailwind v3 ignora `content` de presets). Em lib publicada, usar `...require('@ngx-smz/ui-kit/tailwind.content')`; no monorepo, o glob do código-fonte.
- **Tema:** importar `themes/default.css` (ou um tema próprio com os mesmos `--smz-*`). Modo escuro via `data-smz-mode="dark"` na raiz.
- **ESLint:** o prefixo de seletor de diretiva passou a aceitar `smz` além de `fury`.

## Tokens do tema

| Grupo | Exemplos |
|---|---|
| Cores semânticas | `primary`, `surface-0..3`, `text`, `text-muted`, `border`, `danger`, `success`, `warning`, `focus-ring` |
| Tipografia | família, tamanhos, pesos, altura de linha |
| Densidade | altura do controle (`sm/md/lg`), paddings, gaps, larguras de dialog e drawer |
| Forma | raio (controle, card, overlay), espessura da borda |
| Elevação | sombras de card, popover, dialog |
| Movimento | durações e easing |

Tokens por componente (`--smz-button-radius`) só quando necessário. Começar sem eles.

## Riscos a validar cedo

- **Tailwind em lib publicada:** o Tailwind v3 só gera classes que encontra no `content`. Entregar um preset do ui-kit que inclua seu próprio caminho e validar no app `demos` antes de migrar componentes.
- **Variantes** (`severity`, `size`, `outlined`): padronizar uma função própria que combina classes por variante, antes do primeiro componente.
- **Tema do layout:** `ngx-smz-ui-layout/.../app.configurator.ts` depende de `@primeuix/themes`; há muitas classes `--p-*`/`p-*` em templates. Criar o mapeamento de tokens antes da fase final.

## Fases

**Fase 0 — Estabilizar.** Fixar `primeng`, `@primeuix/themes` e `primeicons` em `21.x` sem `^`.

**Fase 1 — Fundação.**
- Criar o projeto `ngx-smz-ui-kit`, o preset Tailwind, o tema padrão e a função de variantes.
- Criar tipos próprios (`SmzMenuItem`, `SmzTreeNode`, `SmzFilterMetadata`, ...) e parar de expor tipos do PrimeNG na API pública da core.
- Substituir `PrimeTemplate`/`SharedModule` por diretivas próprias de template.
- Lint proibindo novos `import ... from 'primeng/*'` fora de uma pasta de adaptadores.
- Prova de conceito: um componente simples no `demos`, validando o fluxo de Tailwind + tema.

**Fase 2 — Componentes simples.** `button`, `tooltip`, `ripple`, `inputtext`, `textarea`, `checkbox`, `radiobutton`, `toggleswitch`, `badge`, `tag`, `divider`, `skeleton`, `progressbar`, `message`. Trocar `primeicons` por fonte de ícones própria (46 ícones usados hoje).

**Fase 3 — Overlays (CDK).** `dialog`, `dynamicdialog`, `confirmdialog`, `drawer`, `popover`, `menu`, `toast`.

**Fase 4 — Formulários ricos.** `select`, `multiselect`, `listbox`, `selectbutton`, `inputnumber`, `datepicker`, `autocomplete`, `inputmask`, `fileupload`. O `datepicker` é o item mais custoso.

**Fase 5 — Dados.** `smz-ui-table` primeiro (filtros, ordenação, paginação, seleção, estado), depois `tree`, `treetable`, `dataview`, `picklist`, `scroller`.

**Fase 6 — Remoção.** Tirar `providePrimeNG`, `@primeuix/themes`, `primeflex`, `tailwindcss-primeui` e `primeng`. Migrar os apps de demo, atualizar `AGENTS.md` e o CHANGELOG. Remover os componentes `@deprecated` da core numa major futura.

## Uso atual (referência)

Imports por módulo, maiores: `api` 136, `button` 61, `utils` 25, `config` 17, `tooltip` 16, `inputtext` 15, `drawer` 14, `ripple` 13, `select` 11, `table` 9, `selectbutton` 9, `popover` 8. Em `primeng/api`: `MenuItem` 55, `SharedModule` 30, `PrimeTemplate` 30, `TreeNode` 28.
