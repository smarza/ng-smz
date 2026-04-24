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

- [ ] `setLayout` — por breakpoint e `colType`
- [ ] `customizeStyles` — `group.styleClass`
- [ ] `customizeInputStyles` — `inputStyleClass`
- [ ] `hide` — grupo oculto
- [ ] `reorder` — ordem de `children` por `propertyName`
- [ ] `calendar` — criação + atualização; erro `property` com `'.'`
- [ ] `checkbox` — criação + atualização; erro `property` com `'.'`
- [ ] `checkboxGroup` — criação; erro `property` com `'.'`
- [ ] `dropdown` — criação + atualização; label/opções obrigatórios; erro `'.'`
- [ ] `linkedDropdown` — `dependsOn` + opções; erro `'.'`
- [ ] `multiselect` — criação + atualização; erro `'.'`
- [ ] `linkedMultiselect` — criação; erro `'.'`
- [ ] `colorPicker` — criação + atualização; erro `'.'`
- [ ] `currency` — criação + atualização; erro `'.'`
- [ ] `number` — criação + atualização; erro `'.'`
- [ ] `radioGroup` — criação + atualização; erro `'.'`
- [ ] `switch` — criação + atualização; erro `'.'`
- [ ] `textArea` — criação + atualização; erro `'.'`
- [ ] `contentMask` — criação + defaults de config; erro `'.'`
- [ ] `tagArea` — criação; erro `'.'`
- [ ] `autocompleteTagArea` — criação; erro `'.'`
- [ ] `text` — criação + atualização; erro `'.'`
- [ ] `text` + `validators().required` — toque e erro required
- [ ] `textButton` — criação (callback obrigatório); erro `'.'`
- [ ] `file` — criação + atualização; erro `'.'`
- [ ] `list` — criação; ramo que proíbe mudar `label`/`defaultValue` quando vêm de UI definitions
- [ ] `mask` — criação + atualização; erro `'.'`
- [ ] `password` — criação + atualização; erro `'.'`
- [ ] `password` (smoke) — presença no smoke agregado (não dispensa spec dedicada de API)
- [ ] `addPasswordConfirmation` — segundo controlo e validação `MustMatch`
- [ ] `tree` — criação + atualização; erro `'.'`
- [ ] `form` (getter) — regresso a `SmzFormBuilder`

---

## `SmzFormInputBuilder` (comum a todos os tipos de input)

- [ ] `setLayout`
- [ ] `customizeStyles`
- [ ] `hide`
- [ ] `hideLabel`
- [ ] `disable`
- [ ] `excludeFromResponse`
- [ ] `overrideResponseFormat`
- [ ] `withHelp` (→ `SmzFormTooltipHelpBuilder`)
- [ ] `withCustomTooltip`
- [ ] `withPopover`
- [ ] `withConditionalTooltip`
- [ ] `setVisibilityCondition`
- [ ] `setVisibilityFunction` — visibilidade por função (não misturar com `setVisibilityCondition`)
- [ ] `addDataDependency` — `some` / `none` e callback
- [ ] `validators` — cadeia até `SmzFormInputValidatorBuilder` (`required` / `length` / `range` / `custom` / `email` → subsecção)
- [ ] `placeAt` — `after` / `before` e erros (mesmo `propertyName`, posição inválida, destino inexistente)
- [ ] `group` (getter)

### `SmzFormInputValidatorBuilder`

- [ ] `required` — efeito em calendar (`showButtonBar`) quando aplicável
- [ ] `length`
- [ ] `range`
- [ ] `custom`
- [ ] `email`
- [ ] `input` (getter) — fim da cadeia

---

## Builders de label / ajuda (encadeamento a partir de `with*`)

### `SmzFormTooltipHelpBuilder`

- [ ] instanciação a partir de `withHelp`
- [ ] `withStyleClass`
- [ ] `withPosition` — `top` | `bottom` | `left` | `right`
- [ ] `input` (getter) — fim da cadeia

### `SmzFormCustomTooltipBuilder`

- [ ] instanciação a partir de `withCustomTooltip`
- [ ] `withStyleClass`
- [ ] `withPosition` — `top` | `bottom` | `left` | `right`
- [ ] `input` (getter)

### `SmzFormPopoverBuilder`

- [ ] instanciação a partir de `withPopover`
- [ ] `withButtonIcon`
- [ ] `withButtonStyleClass`
- [ ] `input` (getter)

### `SmzFormConditionalTooltipBuilder`

- [ ] instanciação + `resolveMessage`
- [ ] `withStyleClass`
- [ ] `withPosition` — `top` | `bottom` | `left` | `right`
- [ ] `input` (getter)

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

- [ ] Cobertura indireta via `setLayout` / `useLayout` (UI def.) em todos os breakpoints `EXTRA_SMALL` … `EXTRA_LARGE`

---

## Dialogs — `SmzDialogBuilder`

- [ ] E2E com formulário em diálogo (harness ou app dedicado a definir) — liga a `SmzFormBuilder.dialog` e forms em diálogo

---

## Tables — `smz-tables` / colunas / estado

- [ ] E2E (harness ou host a definir)

---

## UI spec / json-render (`ui-spec-demo`, port **4106**)

- [x] [`ui-spec-protocol-forms.spec.ts`](ui-spec-protocol-forms.spec.ts)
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

*(Contratos e detalhe: [`e2e/COVERAGE-DETAILS.md`](COVERAGE-DETAILS.md), `specs/223-playwright-demo-e2e/`.)*
