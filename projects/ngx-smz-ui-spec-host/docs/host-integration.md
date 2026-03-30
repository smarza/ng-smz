# Host integration: state, bindings, and actions (`@ngx-smz/ui-spec-host`)

This document describes how application hosts connect **`ngx-smz-ui-declarative-renderer`** to application state and dispatch paths (**FR-015**), aligned with **`@ngx-smz/core`** and typical **NGXS** usage in SMZ applications.

## Outcomes you can observe

| Output | Purpose |
|--------|---------|
| **`hostOutcome`** | Validation and catalog support results (**FR-010**). |
| **`action`** | **Catalog-named** intents: **`actionName`** (or equivalent in the shipped union) + **`params`**, with **form context** when applicable (same contract as `@ngx-smz/ui-spec-render`; see `specs/236-catalog-registry-handlers/contracts/host-action-event-contract.md`). |
| **`stateBindingChange`** | Emits **`{ type: 'state_patch', path, value }`** when a form control is bound to a protocol `{ "$bindState": "/path" }` entry and the user changes the value. |

## Two-way bindings (`$bindState`)

For nested protocol **`Input`** and **`Checkbox`** nodes, the mapper records a JSON Pointer path on the SMZ field as internal metadata (`bindingStatePath`) and seeds **`defaultValue`** from document **`state`** where applicable. At runtime, **`stateBindingChange`** forwards **`valueChanges`** from the matching reactive **`FormControl`** so the host can patch stores.

**Host responsibilities**

1. **Apply patches** to your canonical state (e.g. NGXS `patchState`, component signals, or feature stores). The **`path`** string matches the normative **`$bindState`** path (e.g. `/form/email`).
2. **Pass updated specification values** back into **`[spec]`** when your state changes and the UI must reflect it. Prefer **immutable** updates so change detection and validation re-run predictably.
3. **Do not** rely on mutating the previous **`spec`** object in place unless your change-detection strategy is built for that pattern.

### State binding vs explicit submit (FR-008)

**`$bindState`** (and **`stateBindingChange`**) reflect field edits into your store or signals. They **do not** constitute a form submission. Only an explicit catalog action such as **`submit_form`** on a **Button** produces **`action`** with **`formContext`** (values, **`valid`**, validation errors). Registry handlers should treat **`dispatch`** / **`apiCall`** as separate side-effect paths from **`submit_form`**.

## Actions (catalog-backed)

**`action`** emits **`SmzRendererActionEvent`** values aligned with the **greenfield** contract: the instance document uses **`action: { name, params }`** only (**FR-003** in `specs/236-catalog-registry-handlers/spec.md`). At runtime, integrators receive **`actionName`** + **`params`** (and **form context** for actions such as **`submit_form`**). Route work in the **application registry** by **`actionName`** (e.g. **`dispatch`**, **`navigate`**, **`submit_form`**, **`apiCall`**) — not by a separate `type: 'submit' | 'navigate'` field on the **spec** JSON.

**Navigation** and **form submission** are **catalog actions** (`navigate` with params such as **`url`** / **`to`**; **`submit_form`** with **`formId`**, etc.), with **allowlists** and policy applied in handlers per product documentation.

## NGXS alignment

A common pattern:

1. Subscribe to **`stateBindingChange`** and map **`path` / `value`** into **`patchState`** or a dedicated action that updates the slice your spec reads from **`state`**.
2. Subscribe to **`action`** and dispatch commands (e.g. login, save) that use the same store or services.
3. Keep **screen-specific** spec fragments in the store or a **facade** that exposes **`spec`** as a **signal** or **observable** passed to **`[spec]`**.

## API helpers (optional)

**`wireUiRenderStateBindingSubscriptions`** mirrors the internal wiring used by the declarative renderer if you need the same behavior outside the component (e.g. tests or custom hosts). Prefer **`ngx-smz-ui-declarative-renderer`** for normal screens.
