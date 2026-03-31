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
