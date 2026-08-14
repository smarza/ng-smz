# E2E coverage — detalhes

Complemento de [`e2e/COVERAGE.md`](COVERAGE.md): rotas, matrizes e referências. O **estado** (feito / por fazer) mantém-se só na checklist do `COVERAGE.md`.

## Apps e portas

| App | Porta | Playwright `baseURL` |
|-----|-------|----------------------|
| `e2e-builder-harness` | 4107 | `http://localhost:4107` — projeto `chromium-harness` |
| `demos` | 4105 | `http://localhost:4105` |
| `ui-spec-demo` | 4106 | `http://localhost:4106` |
| `hephaestus` | 4290 | *(roadmap E2E sidebar)* `http://localhost:4290` — ainda sem projeto dedicado em `playwright.config`; ver checklist em [`COVERAGE.md`](COVERAGE.md) secção **Layout — sidebar** |

## Forms — rotas

- **Harness:** `/harness/forms/<caseId>`, `data-testid` `harness-forms-<caseId>`
- **Harness (SmzFormBuilder contracts):** `/harness/form-builder-contracts`, `data-testid` `harness-form-builder-contracts-root` — ver [`e2e/harness/smz-form-builder.spec.ts`](harness/smz-form-builder.spec.ts)
- **Harness (SmzFormGroupBuilder contracts):** `/harness/form-group-builder-contracts`, `data-testid` `harness-form-group-builder-contracts-root` — ver [`e2e/harness/smz-form-group-builder.spec.ts`](harness/smz-form-group-builder.spec.ts)
- **Harness (SmzFormInputBuilder contracts):** `/harness/form-input-builder-contracts`, `data-testid` `harness-form-input-builder-contracts-root` — ver [`e2e/harness/smz-form-input-builder.spec.ts`](harness/smz-form-input-builder.spec.ts)
- **Harness (SmzFormTooltipHelpBuilder contracts):** `/harness/form-tooltip-help-builder-contracts`, `data-testid` `harness-form-tooltip-help-builder-contracts-root` — ver [`e2e/harness/smz-form-tooltip-help-builder.spec.ts`](harness/smz-form-tooltip-help-builder.spec.ts)
- **Harness (SmzFormCustomTooltipBuilder contracts):** `/harness/form-custom-tooltip-builder-contracts`, `data-testid` `harness-form-custom-tooltip-builder-contracts-root` — ver [`e2e/harness/smz-form-custom-tooltip-builder.spec.ts`](harness/smz-form-custom-tooltip-builder.spec.ts)
- **Harness (SmzFormPopoverBuilder contracts):** `/harness/form-popover-builder-contracts`, `data-testid` `harness-form-popover-builder-contracts-root` — ver [`e2e/harness/smz-form-popover-builder.spec.ts`](harness/smz-form-popover-builder.spec.ts)
- **Harness (SmzFormConditionalTooltipBuilder contracts):** `/harness/form-conditional-tooltip-builder-contracts`, `data-testid` `harness-form-conditional-tooltip-builder-contracts-root` — ver [`e2e/harness/smz-form-conditional-tooltip-builder.spec.ts`](harness/smz-form-conditional-tooltip-builder.spec.ts)
- **Demos:** `/forms#<useCaseId>`, `data-testid` `demo-forms-<useCaseId>` — `SmzFormInputValidatorBuilder` / `SmzBuilderUtilities` no fluxo `validators()`: [`e2e/forms/smz-form-input-validator-builder.spec.ts`](forms/smz-form-input-validator-builder.spec.ts) (use case `validator-utilities`)
- **Demos (dialogs):** `/dialogs#<useCaseId>`, secção `demo-dialog-<useCaseId>`, botão `demo-dialog-<useCaseId>-open`, shell da lib `{useCaseId}` / `{useCaseId}-confirm` / … — [`e2e/dialogs/smz-dialog-builder.spec.ts`](dialogs/smz-dialog-builder.spec.ts)

Label no harness: quatro `caseId` (`labelHelpPopover`, …) em vez de um único `label-help-tooltip-popover`.

## Catálogo demos

`FORMS_USE_CASES` em `projects/demos/.../forms-use-cases.ts` — **26** entradas. O que falta como E2E **dedicado** está em **`[ ]`** em [`COVERAGE.md`](COVERAGE.md). Vários controlos aparecem só no smoke de `all-inputs` até haver linha dedicada.

## Mapa de cenários (folha ↔ rota demos)

| Folha (título abreviado) | `useCaseId` demos |
|--------------------------|-------------------|
| Validators: if / endIf (build-time) | `validator-utilities` |
| visibility-condition | `visibility-condition` |
| text | `text` |
| checkbox | `checkbox` |
| checkbox-group | `checkbox-group` |
| multiselect | `multiselect` |
| all-inputs | `all-inputs` |
| withHelp / withCustomTooltip / withPopover / withConditionalTooltip | `label-help-tooltip-popover` |

## Ficheiros E2E (repo)

**Forms (builders):** [`e2e/harness/smz-form-builder.spec.ts`](harness/smz-form-builder.spec.ts) (`SmzFormBuilder`); [`e2e/harness/smz-form-group-builder.spec.ts`](harness/smz-form-group-builder.spec.ts) (`SmzFormGroupBuilder`); [`e2e/harness/smz-form-input-builder.spec.ts`](harness/smz-form-input-builder.spec.ts) (`SmzFormInputBuilder`); [`e2e/forms/smz-form-input-validator-builder.spec.ts`](forms/smz-form-input-validator-builder.spec.ts) (`SmzFormInputValidatorBuilder`, app **demos**); [`e2e/harness/smz-form-tooltip-help-builder.spec.ts`](harness/smz-form-tooltip-help-builder.spec.ts) (`SmzFormTooltipHelpBuilder`); [`e2e/harness/smz-form-custom-tooltip-builder.spec.ts`](harness/smz-form-custom-tooltip-builder.spec.ts) (`SmzFormCustomTooltipBuilder`); [`e2e/harness/smz-form-popover-builder.spec.ts`](harness/smz-form-popover-builder.spec.ts) (`SmzFormPopoverBuilder`); [`e2e/harness/smz-form-conditional-tooltip-builder.spec.ts`](harness/smz-form-conditional-tooltip-builder.spec.ts) (`SmzFormConditionalTooltipBuilder`); um ficheiro `*.spec.ts` por classe de builder — ver convenção em [`e2e/COVERAGE.md`](COVERAGE.md).

**Dialogs / tables (demos):** [`e2e/dialogs/smz-dialog-builder.spec.ts`](dialogs/smz-dialog-builder.spec.ts); [`e2e/tables/smz-table-builder.spec.ts`](tables/smz-table-builder.spec.ts); [`e2e/tables/table-viewport-persistence.spec.ts`](tables/table-viewport-persistence.spec.ts).

**UI spec / registry / render:**

- `e2e/ui-spec-protocol-forms.spec.ts` — smoke por kind de campo do protocolo + `Form` (`SmzFormGroup`) + props de campo comuns (`isDisabled`, …); JSON `demo/ui-spec-demo/src/assets/ui-spec/protocol-forms-demo.json`
- `e2e/ui-spec-ui-render-actions.spec.ts`
- `e2e/ui-spec-ui-render-keyboard.spec.ts`
- `e2e/ui-spec-ui-render-state-binding.spec.ts`
- `e2e/ui-spec-ui-render-tabs.spec.ts`
- `e2e/ui-spec-registry-validate-form.spec.ts`
- `e2e/ui-spec-registry-router.spec.ts`
- `e2e/ui-spec-registry-set-state.spec.ts`
- `e2e/ui-spec-registry-dispatch.spec.ts`
- `e2e/ui-spec-registry-http.spec.ts`
- `e2e/ui-spec-registry-export.spec.ts`

## Layout — sidebar (roadmap)

Comportamento alvo: **`@ngx-smz/layout`** + autorização por claims no menu (`sidebar-claims-visibility`). Estado da checklist: [`COVERAGE.md`](COVERAGE.md) → **Layout — sidebar**.

- **Host candidato:** `projects/hephaestus` — menu de teste em `src/app/layout/app.sidebar.ts` (grupo só com item sem claim).
- **Ao implementar:** registar projeto Playwright (ou estender gate existente), `baseURL` na tabela **Apps e portas**, e ancorar testes com `data-testid` / roles estáveis na sidebar do host (evitar strings de documentação como único seletor).

## Manutenção e contratos

- Helpers: `e2e/helpers/demos-forms-navigation.ts`, `e2e/helpers/demos-dialog-navigation.ts`, `e2e/helpers/demos-table-navigation.ts`, `e2e/helpers/harness-forms-navigation.ts`
- Contratos: `specs/223-playwright-demo-e2e/`, p.ex. `e2e-scenario-contract.md`
- Merge gate CI: `.github/workflows/e2e-demos.yml`
