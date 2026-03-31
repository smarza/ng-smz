# Contract: Declarative renderer shell vs default handlers

**Scope**: `UiDeclarativeRendererComponent` (shell) and **default handler modules** in `@ngx-smz/ui-spec-host`.

## Shell **MAY**

- Validate and normalize specification input; compute `renderModel`, `collectedFormModels`, `renderContext`.
- Forward **button** activation to the pipeline: **Activation** → pre-execution **output** → cancellation check → **registry** dispatch.
- Provide **injectable** or constructor-injected **sinks** / context objects passed into handlers (emit `action`, `stateBindingChange`, `hostOutcome`, `markForCheck`).
- Contain **generic** control flow only (no per-action business rules).

## Shell **MUST NOT** (per **FR-001**)

- Contain **implementation** of catalog actions: form submission orchestration, navigation resolution, HTTP, export, `setState` application, `validateForm` feedback loops, etc.
- Grow a **switch** / long **if** chain over **every** `actionName` — routing must be **data-driven** via the registry (lookup by name).

## Handlers **MUST**

- Encapsulate all **default** product behavior for one catalog action (or alias group).
- Use honest typing (**Principle XII**); avoid unsafe assertions.

## Handlers **MAY**

- Call shared **pure** utilities (e.g. `resolveNavigateDestinationFromParams`, form helpers) from `@ngx-smz/ui-spec-render` or local `util` modules.

## Package boundaries

- **`@ngx-smz/ui-spec`**: catalog names and validation only — **no** imports from host (**Principle XIII**).
- **`@ngx-smz/ui-spec-host`**: shell + default handlers + registry.

## Baseline audit (T001)

*Compared against `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts` (2026-03-31).*

### Shell vs contract

| Contract | Baseline |
|----------|----------|
| Validate/normalize input; `renderModel`, `collectedFormModels`, `renderContext` | Satisfied: signals + `createSmzRenderContext` wiring. |
| Button path: activation → pre-execution → cancel → registry dispatch | **Not yet** (User Stories 1–3); only `emitButtonCatalogAction` with inline behavior. |
| Shell **MUST NOT** implement catalog actions (**FR-001**) | **Gap**: `emitSubmitFormFromResolved`, `emitValidateFormCatalogAction`, and `emitNavigateCatalogActionFromParams` hold default product behavior. |
| Shell **MUST NOT** grow a long `if`/`switch` over every `actionName` (**FR-001**) | **Gap**: ordered branches for submit variants → `validateForm` → `navigate` → `isJsonRenderHostOtherCatalogActionName`. |

### Methods and branches to extract (User Story 3)

| Planned handler | Source today |
|-----------------|--------------|
| `handle-submit-form.ts` | `emitSubmitFormFromResolved` (`submit_form` / `submitForm` via `isCatalogSubmitFormActionName`). |
| `handle-validate-form.ts` | `emitValidateFormCatalogAction`. |
| `handle-navigate.ts` | `emitNavigateCatalogActionFromParams` (button). Link path uses `emitNavigateActionForLink` → same navigation helper; full pipeline parity is **A-002** (P2). |
| `handle-api-call.ts` | No separate private method: `emitButtonCatalogAction` emits `action` when `name` is `apiCall`. |
| `handle-dispatch.ts` | Same for `dispatch`. |
| `handle-export-data.ts` | Same for `export_data`. |
| `handle-set-state.ts` | Same for `setState`. |

### Likely to remain orchestration or shared context (not per-action handler modules)

- `resolveCatalogActionFromButtonNode` — parses button activation into `name` + `params`.
- `resolveLiveFormGroup`, `resolveValidationMessagesByField` — form context for handlers (may stay on shell, passed via handler context).
- Module helpers `findFormNodeByFormId`, `findEnclosingFormIdForButton`, `readStateAtPath`, `readRootSpecificationState` — tree/state utilities; colocate with handlers or shared `util` per extraction tasks.
