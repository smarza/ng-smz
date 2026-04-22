# E2E coverage (status)

Uma linha = um teste planejado ou já existente. Marca com **`[x]`** quando o teste existir e passar no CI; deixa **`[ ]`** para o que falta.

**Detalhes** (rotas, ficheiros de spec, contratos): [`e2e/COVERAGE-DETAILS.md`](COVERAGE-DETAILS.md).

---

## Forms — `SmzFormBuilder`

**Implementado hoje:** [`e2e/harness/harness-mvp-forms.spec.ts`](harness/harness-mvp-forms.spec.ts) (`chromium-harness`, port **4107**, `caseId` em [`harness-form-scenarios.ts`](../projects/e2e-builder-harness/src/app/harness-forms/harness-form-scenarios.ts)) e o mesmo comportamento em [`e2e/forms/mvp-forms.spec.ts`](forms/mvp-forms.spec.ts) (demos, port **4105**).

### MVP (merge-blocking — 10 folhas)

- [x] `visibility-condition` — texto dependente de multiselect (`harness` mesmo id)
- [x] `text` — validação required após touch
- [x] `checkbox` — required por checkbox
- [x] `checkbox-group` — required no grupo
- [x] `multiselect` — required satisfeito com opção
- [x] `all-inputs` — smoke de vários controlos no mesmo grupo
- [x] `withHelp` — tooltip do ícone de ajuda (`harness`: `labelHelpPopover`)
- [x] `withCustomTooltip` — tooltip com ícone custom (`harness`: `labelHelpCustomTooltip`)
- [x] `withPopover` — diálogo HTML (`harness`: `labelHelpPopoverDialog`)
- [x] `withConditionalTooltip` — ícone condicionado ao valor (`harness`: `labelHelpConditional`)

### Dedicated E2E por `useCaseId` do catálogo (além do MVP)

Cada item = teste focado no catálogo [`forms-use-cases.ts`](../projects/demos/src/app/pages/demos/forms/forms-use-cases.ts) (preferir cenário no **harness** quando possível).

- [ ] `calendar`
- [ ] `dropdown`
- [ ] `linked-dropdown`
- [ ] `linked-multiselect`
- [ ] `color-picker`
- [ ] `currency`
- [ ] `number`
- [ ] `radio-group`
- [ ] `switch`
- [ ] `text-button`
- [ ] `file`
- [ ] `list-dialog-crud`
- [ ] `list-inline-crud`
- [ ] `password` (além do que já aparece em `all-inputs`)
- [ ] `password-with-confirmation`
- [ ] `tag-area`
- [ ] `multiple-groups`

*Smoke em `all-inputs` não conta como dedicated — mantém `[ ]` até existir spec focado no `useCaseId`.*

---

## Dialogs — `SmzDialogBuilder`

- [ ] E2E com formulário em diálogo (harness ou app dedicado a definir)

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

## Backlog (prioridade sugerida)

Ordem para novos itens **`[ ]`** em Forms dedicado:

1. `calendar`, `dropdown`, `radio-group`, `switch`
2. `linked-dropdown`, `linked-multiselect`
3. `color-picker`, `currency`, `number`
4. listas CRUD (`list-dialog-crud`, `list-inline-crud`) — confirmar offline-safe (FR-011)
5. `text-button`, `file`, `password-with-confirmation`, `tag-area`, `multiple-groups`

*(Detalhe e contratos: [`COVERAGE-DETAILS.md`](COVERAGE-DETAILS.md), `specs/223-playwright-demo-e2e/`.)*
