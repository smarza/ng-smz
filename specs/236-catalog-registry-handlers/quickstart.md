# Quickstart: Catalog, registry and handlers (integrators)

For developers implementing or validating this feature in the **ng-smz** monorepo.

## Prerequisites

- **pnpm** and **Node** per root `package.json`.
- Angular workspace; libraries are consumed via **path mapping** to `dist/` (see constitution Principle XI).

## Build order (libraries)

When touching multiple packages, build in **dependency order** (lowest first):

1. `projects/ngx-smz-ui` → `@ngx-smz/core`
2. `projects/ngx-smz-ui-spec` → `@ngx-smz/ui-spec`
3. `projects/ngx-smz-ui-spec-render` → `@ngx-smz/ui-spec-render`
4. `projects/ngx-smz-ui-spec-host` → `@ngx-smz/ui-spec-host`

Use **Nx** targets from the repo root (exact names may vary; inspect `project.json` / `nx.json`):

- Example pattern: `pnpm exec nx run ngx-smz-ui-spec:build` then render, then host.

**Rule**: Any **demo** or **E2E** that imports path-mapped packages needs those packages **built** before `ng serve` or Playwright — CI workflows must stay in sync (`.github/workflows/e2e-demos.yml`).

## Where to work

| Concern | Primary location |
|--------|-------------------|
| Protocol types, validation, catalog definitions | `projects/ngx-smz-ui-spec/src/lib/` |
| Tree mapping, button/link action wiring | `projects/ngx-smz-ui-spec-render/src/lib/` |
| Declarative renderer, `action` / `stateBindingChange` outputs | `projects/ngx-smz-ui-spec-host/src/lib/` |
| Reference app, isolated demos | `demo/ui-spec-demo/` |
| Playwright E2E | `e2e/` |
| Product / protocol docs | `projects/ngx-smz-ui-spec-render/docs/` |

## Tests

- **Unit / integration (Vitest)**: Co-located `*.spec.ts` under affected projects; run via Nx or workspace scripts.
- **E2E (Playwright)**: `pnpm run e2e:ci` or the script defined in root `package.json` — use the **chromium-ui-spec-demo** (or current) project from `playwright.config.ts`.

## Minimal integration checklist (new named action)

1. Add the action to the **catalog** (params schema).
2. Add **validation** rules so invalid documents fail before render.
3. Ensure **renderer** passes **name + params** through to the host.
4. Extend **host** `action` payload for the new variant if needed.
5. Register a **handler** in the demo app (or product app).
6. Add **demo route** + **Playwright** spec row in the coverage matrix.

## Documentation updates

- Public API: JSDoc on new exports.
- **CHANGELOG.md** at repo root for user-visible library changes.
- `host-integration.md` when host outputs or integration steps change.
