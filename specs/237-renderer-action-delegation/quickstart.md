# Quickstart: Renderer action delegation (237)

For developers implementing [spec.md](./spec.md) in the **ng-smz** monorepo.

## Prerequisites

- **pnpm** and **Node** per root `package.json`.
- Path-mapped `dist/` builds per constitution Principle XI.

## Build order

When touching multiple packages, build **dependency order** (same as [236 quickstart](../236-catalog-registry-handlers/quickstart.md)):

1. `projects/ngx-smz-ui` → `@ngx-smz/core` (only if this feature touches core)
2. `projects/ngx-smz-ui-spec` → `@ngx-smz/ui-spec`
3. `projects/ngx-smz-ui-spec-render` → `@ngx-smz/ui-spec-render`
4. `projects/ngx-smz-ui-spec-host` → `@ngx-smz/ui-spec-host`

Example:

```bash
pnpm exec nx run ngx-smz-ui-spec:build
pnpm exec nx run ngx-smz-ui-spec-render:build
pnpm exec nx run ngx-smz-ui-spec-host:build
```

Then build **demo/ui-spec-demo** if validating integration.

## Where to work

| Concern | Location |
|--------|----------|
| Catalog action names (source of truth) | `projects/ngx-smz-ui-spec/src/lib/catalog/json-render-catalog-action-names.ts` |
| Declarative renderer shell | `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts` |
| Default handlers (new) | Dedicated folder under `projects/ngx-smz-ui-spec-host/src/lib/` (exact path in [tasks.md](./tasks.md) when created) |
| Event types (`SmzRendererActionEvent`, extensions) | `projects/ngx-smz-ui-spec-render/src/lib/types/json-render-events.types.ts` |
| Demo wiring | `demo/ui-spec-demo/src/app/` |
| E2E | `e2e/` |

## Tests

- **Vitest**: Host project specs for shell ordering, registry exhaustiveness, cancellation, missing handler.
- **Playwright**: Update or add flows if demo behavior or URLs change.

## Consumer checklist (after implementation)

1. Subscribe to **pre-execution** output when observability or veto is needed; call `cancelDefault()` **synchronously** to block default handling.
2. Keep subscribing to **`action`** / **`stateBindingChange`** for post-handler outcomes (see [contracts/pre-execution-cancellation.md](./contracts/pre-execution-cancellation.md)).
3. Read **CHANGELOG** for new outputs and any migration from inlined shell behavior.

## Documentation

- JSDoc on new **public** outputs and types.
- Root **CHANGELOG.md** for user-visible `@ngx-smz/ui-spec-host` / `@ngx-smz/ui-spec-render` changes.
