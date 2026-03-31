# Data model: Declarative renderer action delegation

**Feature**: [spec.md](./spec.md)

## Entities

### Activation (runtime)

A single user-driven trigger from the render tree (P1: **Button** via `onButtonNodeActivate`).

| Field | Description |
|-------|-------------|
| `actionName` | Catalog action name (`JsonRenderCatalogActionName`). |
| `params` | Resolved `params` from the catalog action on the node. |
| `sourceNodeId` | Identifier of the activating node (for metadata / tests). |
| `forms` | Collected form models (`CollectedFormModels`) available to handlers that need `FormGroup` access. |

**Validation rules**: `actionName` MUST be a catalog-supported name at the time of dispatch (already gated by `isJsonRenderCatalogActionName` in current flow).

---

### Before-action (pre-execution) payload

Emitted **before** the default handler runs; includes cancellation affordance.

| Field / method | Description |
|----------------|-------------|
| `actionName` | Same as activation. |
| `params` | Same as activation. |
| `cancelDefault` | Callable **once** (or idempotent) to mark this activation as **cancelled** for default handler execution. |
| `metadata` | Optional: `nodeId`, `formContext` preview, and other fields needed for observability without re-parsing the spec. |

**State transition**: `pending` → integrator may call `cancelDefault()` → `cancelled` or remains `pending` → shell invokes default handler only if `pending`.

---

### Default handler registry

Logical map from **catalog action name** to **handler function**.

| Concept | Description |
|---------|-------------|
| Key | `JsonRenderCatalogActionName` (or alias group resolved to canonical name before lookup). |
| Value | Pure function or injectable service operation with access to **host context** (emit sinks, forms, CD). |
| Coverage | **Every** name in `JSON_RENDER_CATALOG_ACTION_NAMES` MUST have an entry for shipped product behavior (**FR-007**). |

**Validation rules**: Startup or unit test **exhaustiveness check** — registry keys cover the full catalog list; missing key is a **build-time or test** failure where feasible, and **runtime** structured failure if still invoked.

---

### Host shell responsibilities (non-entities)

| Responsibility | Allowed |
|----------------|---------|
| Validate spec, normalize tree, render **SmzJsonNodeHostComponent** | Yes |
| Wire **onButtonNodeActivate** → build **Activation** → emit **before-action** → read cancel → resolve handler → invoke handler | Yes |
| Implement submit / navigate / apiCall **inside** the component class | **No** (moved to handler modules) |

---

### Handler context (conceptual)

Data passed to handlers so they do not import the renderer component:

| Field | Description |
|-------|-------------|
| `activation` | Activation (above). |
| `emitAction` | Sink for `SmzRendererActionEvent` (or narrowed helper). |
| `emitStateBindingChange` | Sink for `UiRenderStateBindingPatchEvent`. |
| `changeDetectorRef` | For `markForCheck` when handlers mutate view-related state. |
| `readSpecificationState` | Access to root spec `state` when needed (e.g. `afterValidateStatePath`). |

Exact TypeScript interfaces belong in **source** (`@ngx-smz/ui-spec-host`), not duplicated here.

---

## Relationships

```text
Button (render tree)
  → onButtonNodeActivate
      → Activation
          → BeforeAction emit (optional cancel)
              → [if not cancelled] Registry.lookup(actionName)
                  → DefaultHandler(activation, context)
                      → emitAction / emitStateBindingChange
```

---

## Error model (missing handler)

| Field | Description |
|-------|-------------|
| `kind` | `missing_default_handler` (or stable code). |
| `actionName` | Which catalog name had no registry entry. |

Surfaced via **hostOutcome** and/or dedicated output per [contracts/default-handler-registry.md](./contracts/default-handler-registry.md).
