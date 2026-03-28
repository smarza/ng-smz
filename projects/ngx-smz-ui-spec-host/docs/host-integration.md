# Host integration: state, bindings, and actions (`@ngx-smz/ui-spec-host`)

This document describes how application hosts connect **`ngx-smz-ui-declarative-renderer`** to application state and dispatch paths (**FR-015**), aligned with **`@ngx-smz/core`** and typical **NGXS** usage in SMZ applications.

## Outcomes you can observe

| Output | Purpose |
|--------|---------|
| **`hostOutcome`** | Validation and catalog support results (**FR-010**). |
| **`action`** | Structured **submit** and **navigate** intents from SMZ controls (same shape as `@ngx-smz/ui-spec-render`). |
| **`stateBindingChange`** | Emits **`{ type: 'state_patch', path, value }`** when a form control is bound to a protocol `{ "$bindState": "/path" }` entry and the user changes the value. |

## Two-way bindings (`$bindState`)

For nested protocol **`Input`** and **`Checkbox`** nodes, the mapper records a JSON Pointer path on the SMZ field as internal metadata (`bindingStatePath`) and seeds **`defaultValue`** from document **`state`** where applicable. At runtime, **`stateBindingChange`** forwards **`valueChanges`** from the matching reactive **`FormControl`** so the host can patch stores.

**Host responsibilities**

1. **Apply patches** to your canonical state (e.g. NGXS `patchState`, component signals, or feature stores). The **`path`** string matches the normative **`$bindState`** path (e.g. `/form/email`).
2. **Pass updated specification values** back into **`[spec]`** when your state changes and the UI must reflect it. Prefer **immutable** updates so change detection and validation re-run predictably.
3. **Do not** rely on mutating the previous **`spec`** object in place unless your change-detection strategy is built for that pattern.

## Actions (submit / navigate)

**`action`** emits **`SmzRendererActionEvent`** values: **`submit`** includes **`formId`** and **`getRawValue()`**-compatible payloads from the reactive form; **`navigate`** includes **`to`**. Handle **`submit`** by dispatching commands, calling APIs, or routing; handle **`navigate`** with the Angular **`Router`** or app-specific navigation.

## NGXS alignment

A common pattern:

1. Subscribe to **`stateBindingChange`** and map **`path` / `value`** into **`patchState`** or a dedicated action that updates the slice your spec reads from **`state`**.
2. Subscribe to **`action`** and dispatch commands (e.g. login, save) that use the same store or services.
3. Keep **screen-specific** spec fragments in the store or a **facade** that exposes **`spec`** as a **signal** or **observable** passed to **`[spec]`**.

## API helpers (optional)

**`wireUiRenderStateBindingSubscriptions`** mirrors the internal wiring used by the declarative renderer if you need the same behavior outside the component (e.g. tests or custom hosts). Prefer **`ngx-smz-ui-declarative-renderer`** for normal screens.
