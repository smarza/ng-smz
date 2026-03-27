# Quickstart: Validate remove SMZ conversion layer

**Feature**: `001-remove-smz-spec-conversion`  
**Branch**: `001-remove-smz-spec-conversion`

## Prerequisites

- Node/pnpm per workspace root.
- Nx workspace at repo root `F:\Repositories\Lib\ng-smz` (adjust paths if different).

## Build order (path-mapped libraries)

Per constitution **Principle XI**, build libraries **before** apps that consume `dist/` path mappings:

1. Packages that **@ngx-smz/ui-spec-render** depends on (e.g. **@ngx-smz/ui-spec**, **@ngx-smz/core** as per project dependency graph).
2. **`ngx-smz-ui-spec-render`** (`ng build ngx-smz-ui-spec-render` or Nx equivalent).
3. **`ngx-smz-ui-spec-host`**.
4. **Demos** (e.g. `demo/...`) that import the host.

Use **`nx graph`** or project `project.json` if the order is non-obvious; document any new dependency in **plan.md** if added.

## Local verification (after implementation)

1. **Unit tests**: Run Vitest targets for **ngx-smz-ui-spec-render** and **ngx-smz-ui-spec-host** (changed specs: conversion, import bridge, validation, node host, integration). Include coverage for **FR-015**: unimplemented node type at render → **structured failure**, not silent success.
2. **Lint**: `eslint` on affected projects — **zero warnings** (Principle II).
3. **Consumer**: Build/serve at least one demo using **UiDeclarativeRendererComponent** with sample specs under `demo/**/Specs/*.json`; confirm screens match pre-change behavior (**FR-011**).
4. **E2E**: If **`.github/workflows/e2e-demos.yml`** covers declarative flows, run the same Playwright suite locally or in CI after pushing.

## CI

- If **paths:** filters or build steps change for new/modified libraries, update **`.github/workflows/e2e-demos.yml`** (Principle XI).

## Docs to touch (checklist)

Per **FR-013** / **FR-014** and **SC-005**, complete a **documentation audit log** (surfaces reviewed + status) and update:

- Root **CHANGELOG.md** (both packages if exports change).
- **Package READMEs** and **`projects/**/docs/**/*.md`** for affected libraries, especially **@ngx-smz/ui-spec-render** (`json-render-documentation.md` and related), **@ngx-smz/ui-spec-host**, and **@ngx-smz/ui-spec** if integration wording changes.
- **Public JSDoc** on exports that describe the pipeline or interchange.
- **Workspace specs** (`specs/**`) and **contracts** that still describe the removed format as normative; mark historical content explicitly.
- **`.cursor/skills`** (e.g. spec-generation, builder-code) so authoring rules match the single-path protocol story.

## Related artifacts

- [plan.md](../plan.md) — Summary and structure  
- [research.md](../research.md) — Decisions  
- [data-model.md](../data-model.md) — Entities  
- [contracts/validated-spec-to-render-pipeline.md](./contracts/validated-spec-to-render-pipeline.md)  
- [contracts/public-api-migration.md](./contracts/public-api-migration.md)
