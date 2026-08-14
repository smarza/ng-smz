# E2E coverage (status)

Uma linha = um teste e2e planejado (ou critério de cobertura) para o método / fluxo indicado. Marca com **`[x]`** quando existir spec que exercite o método no CI; deixa **`[ ]`** para o que falta.

**Detalhes** (rotas, ficheiros de spec, contratos): [`e2e/COVERAGE-DETAILS.md`](COVERAGE-DETAILS.md).

Cobertura alvo: API pública dos builders em [`projects/ngx-smz-ui/.../smz-forms/`](../projects/ngx-smz-ui/src/lib/builders/smz-forms/) — `form-builder`, `form-group-builder` (inclui builders por tipo de input, validadores, lista, árvore, etc.) e `form-ui-definition-builder`, `smz-form-*-tooltip*`, `smz-form-popover-builder`.

**Terminologia:** os testes e2e planeados aqui são **definitivos** (critério de conclusão da cobertura). **Não** se usa a designação *MVP*, *fase mínima* ou títulos provisórios: cada spec existente no repositório é o teste final daquele builder ou fluxo, alinhado a esta lista.

## Convenção de ficheiros E2E (forms / builders)

Cada ficheiro de teste e2e que cubra builders **deve conter apenas testes de um builder** (uma classe de builder por ficheiro), para manter o mapeamento 1:1 entre checklist, spec e responsabilidade.

- O **nome** do ficheiro segue a classe do builder em *kebab-case* com o sufixo lógico do tipo, p.ex. `SmzFormBuilder` → `smz-form-builder.spec.ts`; `SmzFormTooltipHelpBuilder` → `smz-form-tooltip-help-builder.spec.ts`.
- O **caminho** (p.ex. `e2e/forms/`, `e2e/harness/`) fica a cargo do repositório, desde que o `testMatch` do Playwright o inclua; o importante é **não** misturar vários builders no mesmo `*.spec.ts`.

---

## `SmzFormBuilder`

- [x] `group` — criação de form e grupo
- [x] `build` — imutável + `propertyName` únicos
- [x] `debugMode`
- [x] `disableFlattenResponse` — resposta aninhada vs flat
- [x] `runCustomFunctionsOnLoad`
- [x] `emitAllOutputsOnLoad`
- [x] `setCustomBehavior`
- [x] `withNestedResponseKeySeparator` — e rejeição de separador `'.'`
- [x] `applyValues` — defaults por `propertyName` (e erro sem grupos)
- [x] `applyData` — merge (entidade simples por `id` e valores simples) e ramo `debug`
- [x] `setDebounceTime`
- [x] `emitChangesOnFocusExit` — `updateOn: blur` e `skipEmitChangesOnLoad`
- [x] `enableSubmitOnEnter`
- [x] `emitChangesOnAllChanges` — `updateOn: change`
- [x] `avoidEmitChangesOnLoad`
- [x] `showMultipleErrorsMessages`
- [x] `setCustomValidator` — validador ao nível do form
- [x] `dialog` (getter) — form criado a partir de `SmzDialogBuilder` (ver secção Dialogs)
- [x] `fromUiDefinition` — entrada para `SmzFormUiDefinitionBuilder`

---

## `SmzFormGroupBuilder`

- [x] `setLayout` — por breakpoint e `colType`
- [x] `customizeStyles` — `group.styleClass`
- [x] `customizeInputStyles` — `inputStyleClass`
- [x] `hide` — grupo oculto
- [x] `reorder` — ordem de `children` por `propertyName`
- [x] `calendar` — criação + atualização; erro `property` com `'.'`
- [x] `checkbox` — criação + atualização; erro `property` com `'.'`
- [x] `checkboxGroup` — criação; erro `property` com `'.'`
- [x] `dropdown` — criação + atualização; label/opções obrigatórios; erro `'.'`
- [x] `linkedDropdown` — `dependsOn` + opções; erro `'.'`
- [x] `multiselect` — criação + atualização; erro `'.'`
- [x] `linkedMultiselect` — criação; erro `'.'`
- [x] `colorPicker` — criação + atualização; erro `'.'`
- [x] `currency` — criação + atualização; erro `'.'`
- [x] `number` — criação + atualização; erro `'.'`
- [x] `radioGroup` — criação + atualização; erro `'.'`
- [x] `switch` — criação + atualização; erro `'.'`
- [x] `textArea` — criação + atualização; erro `'.'`
- [x] `contentMask` — criação + defaults de config; erro `'.'`
- [x] `tagArea` — criação; erro `'.'`
- [x] `autocompleteTagArea` — criação; erro `'.'`
- [x] `text` — criação + atualização; erro `'.'`
- [x] `text` + `validators().required` — toque e erro required
- [x] `textButton` — criação (callback obrigatório); erro `'.'`
- [x] `file` — criação + atualização; erro `'.'`
- [x] `list` — criação; ramo que proíbe mudar `label`/`defaultValue` quando vêm de UI definitions
- [x] `mask` — criação + atualização; erro `'.'`
- [x] `password` — criação + atualização; erro `'.'`
- [x] `password` (smoke) — presença no smoke agregado (não dispensa spec dedicada de API)
- [x] `addPasswordConfirmation` — segundo controlo e validação `MustMatch`
- [x] `tree` — criação + atualização; erro `'.'`
- [x] `form` (getter) — regresso a `SmzFormBuilder`

---

## `SmzFormInputBuilder` (comum a todos os tipos de input)

- [x] `setLayout`
- [x] `customizeStyles`
- [x] `hide`
- [x] `hideLabel`
- [x] `disable`
- [x] `excludeFromResponse`
- [x] `overrideResponseFormat`
- [x] `withHelp` (→ `SmzFormTooltipHelpBuilder`)
- [x] `withCustomTooltip`
- [x] `withPopover`
- [x] `withConditionalTooltip`
- [x] `setVisibilityCondition`
- [x] `setVisibilityFunction` — visibilidade por função (não misturar com `setVisibilityCondition`); inclui regressão em **dropdown** (preset `controlTypes` + `mergeClone` não pode remover a callback) — harness `smz-form-input-builder-visibility-function-dropdown`
- [x] `addDataDependency` — `some` / `none` e callback
- [x] `validators` — cadeia até `SmzFormInputValidatorBuilder` (`required` / `length` / `range` / `custom` / `email` → subsecção)
- [x] `placeAt` — `after` / `before` e erros (mesmo `propertyName`, posição inválida, destino inexistente)
- [x] `group` (getter)

### `SmzFormInputValidatorBuilder`

- [x] `required` — efeito em calendar (`showButtonBar`) quando aplicável (harness [`e2e/harness/smz-form-input-builder.spec.ts`](harness/smz-form-input-builder.spec.ts))
- [x] `length`
- [x] `range`
- [x] `custom`
- [x] `email`
- [x] `input` (getter) — fim da cadeia
- [x] `SmzBuilderUtilities` — `if` / `endIf` em ramo verdadeiro com `required` / `length` / `email` — demo `validator-utilities` + UI e2e [`e2e/forms/smz-form-input-validator-builder.spec.ts`](forms/smz-form-input-validator-builder.spec.ts)
- [x] `validators().input` sem `required` — opcional com preset explícito (bloqueia default global `isRequired`); mesmo spec de UI
- [x] encadeamento `validators`…`input`…`withHelp`…`input` — ícones de ajuda no demo; mesmo spec de UI
- [ ] `for` — sem e2e dedicado
- [ ] `ifDevelopment` / `ifProduction` — sem e2e dedicado

**Nota:** métodos base (`length`, `email`, …) continuam também cobertos por cenários harness via `SmzFormInputBuilder.validators()`; o ficheiro [`e2e/forms/smz-form-input-validator-builder.spec.ts`](forms/smz-form-input-validator-builder.spec.ts) cobre a API estendida (`SmzBuilderUtilities`) e o preset após `validators()` no app **demos**.

## Builders de label / ajuda (encadeamento a partir de `with*`)

### `SmzFormTooltipHelpBuilder`

- [x] instanciação a partir de `withHelp`
- [x] `withStyleClass`
- [x] `withPosition` — `top` | `bottom` | `left` | `right`
- [x] `input` (getter) — fim da cadeia

### `SmzFormCustomTooltipBuilder`

- [x] instanciação a partir de `withCustomTooltip`
- [x] `withStyleClass`
- [x] `withPosition` — `top` | `bottom` | `left` | `right`
- [x] `input` (getter)

### `SmzFormPopoverBuilder`

- [x] instanciação a partir de `withPopover`
- [x] `withButtonIcon`
- [x] `withButtonStyleClass`
- [x] `input` (getter)

### `SmzFormConditionalTooltipBuilder`

- [x] instanciação + `resolveMessage`
- [x] `withStyleClass`
- [x] `withPosition` — `top` | `bottom` | `left` | `right`
- [x] `input` (getter)

---

## `SmzFormUiDefinitionBuilder`

- [ ] `form` (getter) — `convertFormCreationFeature` / `convertFormUpdateFeature` / `convertFormFeature` e push de `groups` (depende de store/entidade; fluxo e2e a definir)

*Nota: a cadeia `fromUiDefinition` usa também API herdada de `SmzBaseUiDefinitionBuilder` (`forEntity`, `useBehavior`, `ignore`, `rename`, `useSelector`, `override`, `reorder`, `useLayout`); e2e “UI definition” podem mapear esses requisitos quando forem desenhados.*

---

## `SmzFormCalendarBuilder`

- [ ] `enableTouchUI` / `setDateFormat` / `useTodayAsDefaultValue` / `useTimeOnly` / `useDateAndTime`
- [ ] (mais) herança de `SmzFormInputBuilder`

## `SmzFormCheckboxBuilder`

- [ ] `validators().required` + interação
- [ ] `useLabel`
- [ ] `group` (getter) — anotação de label com `*` quando required + `showLabel`

## `SmzFormCheckboxGroupBuilder`

- [ ] `addOption` + grupo required
- [ ] (mais) múltiplas opções e reordenação

## `SmzFormDropdownBuilder`

- [ ] `addOption` / `showFilter` / `autofocusFilter` (e erro se filter off) / `showClear`
- [ ] `addValueReaction` / `addStatusReaction` / `addGroupReaction` — reativo + `get group` (e conflito com `setCustomBehavior` já definido)
- [ ] (mais) herança `SmzFormInputBuilder`

## `SmzFormLinkedDropdownBuilder`

- [ ] `addOption` / `showFilter` / `autofocusFilter` / `showClear`

## `SmzFormMultiselectBuilder`

- [ ] `addOption` + `validators().required`
- [ ] `showFilter` / `autofocusFilter` / `showClear`

## `SmzFormLinkedMultiselectBuilder`

- [ ] `addOption` / `showFilter` / `autofocusFilter` / `showClear`

## `SmzFormRadioGroupBuilder`

- [ ] `addOption` — múltiplas opções

## `SmzFormNumberBuilder`

- [ ] `setFraction` / `useGrouping` / `setLocale`

## `SmzFormTextAreaBuilder`

- [ ] `setRows` / `setSaveFormat`

## `SmzFormContentMaskBuilder`

- [ ] `setRows` / `setQuickAction` / `setInputClass` / `setTagClass` / `setVariable` / `exportHtmlNewLine`

## `SmzFormTextBuilder`

- [ ] required após toque
- [ ] `hideLabel` (override) / `setSaveFormat` / `autoFocus`

## `SmzFormTextButtonBuilder`

- [ ] `hideLabel` / `useLabel` / `useIcon` / `setPlaceholder` / `setStyle` + callback assíncrono

## `SmzFormFileBuilder`

- [ ] `setDefaultFile` / `acceptImages` / `acceptPdf` / `acceptXlsx` / `acceptCsv` / `accept` (exclusão mútua com outros accept)
- [ ] `useBinaryFormat` / `maxSize` / `thumbnailSize` / `disableZoom` / `hideFileSize` / `dragIconClass` / `inputMessage` / `maxDisplayName` / `useGlobalLoader` — e `get group` (erro `useGlobalLoader` + binary)

## `SmzFormListBuilder` e `SmzFormListButtonsBuilder`

- [ ] `addOption` / `showFilter` / `allowBatchCreation` — (erro com input numérico no `get group`) / `height` / `useDialogEditMode` / `hideLabel` / `confirmBeforeRemoveItem` / `setEmptyMessage` / `allowOnlyUniqueData` / `setLimitCount` / `appendNewItemToEnd` / `useFractionNumberInput` / `useNumberInput` / `buttons` →
- [ ] `SmzFormListButtonsBuilder`: `add` / `remove` / `edit` / `sort` / `move` / `clear` / `all` (e erros de combinação) / `list`
- [ ] `get group` (classe de estilo e header hide)

## `SmzFormMaskBuilder`

- [ ] `mask` / `characterPattern` / `exportPattern` / `unmask`

## `SmzFormPasswordBuilder`

- [ ] controlo de password em smoke agregado (não cobre API completa)
- [ ] `setFeedback`
- [ ] `enableToggleMask`
- [ ] `setStrengthRegex` — (junto com `addPasswordConfirmation` quando fizer sentido)

## `SmzFormTagAreaBuilder`

- [ ] `setRows` / `setSaveFormat` / `setTagCharacters` / `addOption`

## `SmzFormAutocompleteTagAreaBuilder` e `SmzFormAutocompleteTagAreaOptionBuilder`

- [ ] `setRows` / `allowCustomValues` / `setSaveFormat` / `setTagCharacters` / `addOption` (devolve option builder)
- [ ] `setSearchTriggerLength` / `setEmptyMessage` / `setLabel` / `setSearchTrigger` / `setSearchResults` / `input` (validações: trigger + results obrigatórios)

## `SmzFormTreeBuilder`

- [ ] `addTreeNode` / `addParentTreeNodes` / `setTreeDependency` / `initializeDataTransformation` / `addRawData` / `addParentRawData` (erros se falta `initializeDataTransformation`)
- [ ] `showFilter` / `setHeightInPixel` / `useChipSeparator` / `allowMultiple` / `allowCheckbox` / `setDefaultValue` / `setDefaultValues` (erros de modo) / `autofocusFilter` / `showClear` / `utilities` (erro sem dados) / `get group` (agregação `allTypes`)

## Tipos com API só por herança (`SmzFormInputBuilder`)

- [ ] `SmzFormColorPickerBuilder` — (apenas `SmzFormInputBuilder`)
- [ ] `SmzFormCurrencyBuilder`
- [ ] `SmzFormSwitchBuilder`

*Smoke geral (vários controlos no mesmo grupo):* [ ] — não dispensa as linhas acima.

### `getSmzTemplate` (export em `form-group-builder.ts`)

- [x] Cobertura indireta via `setLayout` / `useLayout` (UI def.) em todos os breakpoints `EXTRA_SMALL` … `EXTRA_LARGE` — contrato `getSmzTemplate-all-breakpoints-via-setLayout` em [`smz-form-group-builder.spec.ts`](harness/smz-form-group-builder.spec.ts)

---

## Dialogs — `SmzDialogBuilder`

- [x] [`dialogs/smz-dialog-builder.spec.ts`](dialogs/smz-dialog-builder.spec.ts) — `withDialogTestId` + IDs derivados (root, title, close, cancel, confirm, ok, maximize/restore, custom) no app **demos** `/dialogs`

---

## Tables — `smz-tables` / colunas / estado

- [x] [`tables/table-viewport-persistence.spec.ts`](tables/table-viewport-persistence.spec.ts) — viewport persistence (per user): global filter, sort, column visibility, pagination page + page size, combined reload
- [x] [`tables/smz-table-builder.spec.ts`](tables/smz-table-builder.spec.ts) — `withTableTestId` + IDs derivados (root, search, column, row, cell, row-menu) no app **demos** `/table`

---

## UI spec / json-render (`ui-spec-demo`, port **4106**)

- [x] [`ui-spec-protocol-forms.spec.ts`](ui-spec-protocol-forms.spec.ts) — kinds de campo + `Form`/grupo + amostra `isDisabled` (ver `protocol-forms-demo.json`)
- [x] [`ui-spec-ui-render-actions.spec.ts`](ui-spec-ui-render-actions.spec.ts)
- [x] [`ui-spec-ui-render-keyboard.spec.ts`](ui-spec-ui-render-keyboard.spec.ts)
- [x] [`ui-spec-ui-render-state-binding.spec.ts`](ui-spec-ui-render-state-binding.spec.ts)
- [x] [`ui-spec-ui-render-tabs.spec.ts`](ui-spec-ui-render-tabs.spec.ts)
- [x] [`ui-spec-registry-validate-form.spec.ts`](ui-spec-registry-validate-form.spec.ts)
- [x] [`ui-spec-registry-router.spec.ts`](ui-spec-registry-router.spec.ts)
- [x] [`ui-spec-registry-set-state.spec.ts`](ui-spec-registry-set-state.spec.ts)
- [x] [`ui-spec-registry-dispatch.spec.ts`](ui-spec-registry-dispatch.spec.ts)
- [x] [`ui-spec-registry-http.spec.ts`](ui-spec-registry-http.spec.ts)
- [x] [`ui-spec-registry-export.spec.ts`](ui-spec-registry-export.spec.ts)

---

## Layout — sidebar (`@ngx-smz/layout`)

Cenários E2E a definir para o shell Prime (`app-menu` / `app-menuitem`), `SmzUILayout.sidebar` e **`cloneMenuItemsWithClaimVisibility`** (`projects/ngx-smz-ui-layout/src/lib/config/sidebar-claims-visibility.ts`). O host deve expor **`withMenuAuthorization`** / `hasClaim` e um menu estável (p.ex. app **hephaestus** com grupo de teste “sem acesso”, ou **demos** com `data-testid` acordados).

- [ ] Grupo de menu **omitido** quando **todos** os filhos ficam invisíveis por claims (pai sem `claims` e filhos negados — não renderizar cabeçalho nem âncora vazia)
- [ ] Itens com claims satisfeitos **continuam visíveis** junto com rotas irmãs
- [ ] Navegação por **`routerLink`** a partir de um item leaf da sidebar (URL / `router-outlet` ou título de página assertável)
- [ ] (Opcional) Separador raiz vs itens; submenus aninhados (expandir/colapsar) se fizer parte do contrato visual

Implementação: novo `*.spec.ts` sob `e2e/` + projeto Playwright / `baseURL` documentados em [`e2e/COVERAGE-DETAILS.md`](COVERAGE-DETAILS.md) quando existirem.

---

*(Contratos e detalhe: [`e2e/COVERAGE-DETAILS.md`](COVERAGE-DETAILS.md), `specs/223-playwright-demo-e2e/`.)*
