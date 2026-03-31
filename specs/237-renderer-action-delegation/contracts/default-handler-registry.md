# Contract: Default handler registry and missing-handler policy

**Scope**: `@ngx-smz/ui-spec-host` — default implementations for catalog actions (**FR-004**–**FR-007**, **User Story 3–4**).

## Registry shape

- **Keys**: Canonical catalog action names (`JSON_RENDER_CATALOG_ACTION_NAMES` / `JsonRenderCatalogActionName` from `@ngx-smz/ui-spec`), with **alias resolution** (e.g. `submitForm` → canonical handler for `submit_form`) **before** lookup when the wire uses aliases.
- **Values**: Callable handlers that receive a **typed context** (activation + sinks + host services) and perform the former inline logic from the declarative renderer.

## File organization

- **Dedicated folder** under `projects/ngx-smz-ui-spec-host/src/lib/...` (exact path in tasks): **one primary file per action** (or one file per **alias group** if documented).
- A **single composition module** imports handler units and builds the registry object for the shell to consume.

## Exhaustiveness

- **Shipped** product: registry **must** include a handler for **every** catalog-supported name (**FR-007**).
- Enforcement: **Vitest** (or compile-time `satisfies` + helper) that fails when a catalog name lacks a handler.

## Missing handler at runtime

If lookup fails (should not happen when exhaustiveness is enforced):

- **MUST NOT** silently succeed.
- **MUST** surface a **defined failure**: e.g. emit **`hostOutcome`** with a stable issue code **`missing_default_handler`** / equivalent, and/or a dedicated error channel — **integrator-visible**.
- Exact payload recorded in **CHANGELOG** when introduced.

## Handler responsibilities

Handlers **may** call:

- `action` emit (`SmzRendererActionEvent`) for outcomes that match [host-action-event-contract.md](../../236-catalog-registry-handlers/contracts/host-action-event-contract.md).
- `stateBindingChange` for `validateForm` and similar state patches.

The **shell** **must not** duplicate business logic that belongs in handlers.
