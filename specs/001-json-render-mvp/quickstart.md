# Quickstart: develop @ngx-smz/ui-spec-render + demos

## Prerequisites

- Node **v22**, **pnpm** (see root `package.json` / `AGENTS.md`).
- Workspace path aliases: apps consume **`dist/`** builds for `@ngx-smz/core` and (after this feature) **`@ngx-smz/ui-spec-render`**.

## Build order (local)

1. **@ngx-smz/core**:  
   `pnpm exec ng build ngx-smz-ui --configuration development`

2. **@ngx-smz/ui-spec-render**:  
   `pnpm exec ng build ngx-smz-ui-spec-render --configuration development`

3. **demos** (integration):  
   `pnpm run start:demos`  
   App: **http://localhost:4105** (default).

If **`@ngx-smz/layout`** is not needed for json-render, skip its build unless demos or the feature imports it.

## Watch mode

- Terminal A: `pnpm run build-watch:smz-ui`  
- Terminal B: `pnpm run build-watch:smz-ui-layout` **only if** required by demos changes  
- Terminal C: `pnpm run build-watch:json-render`  
- Terminal D: `pnpm run start:demos`

## Running tests

- **Unit (Vitest via Angular CLI)**: `pnpm run test:json-render` (single run). CI-style run with coverage thresholds and Cobertura: `pnpm run test:json-render:ci` (uses `angular.json` target `ngx-smz-ui-spec-render:test:ci`).
- **Playwright** (E2E): `pnpm run e2e` or `pnpm run e2e:ci` per `playwright.config.ts`.

## Lint

- Library sources: `pnpm run lint:json-render` (`projects/ngx-smz-ui-spec-render/src/**/*.ts`).

## Where to read contracts

- [contracts/json-render-public-api.md](./contracts/json-render-public-api.md)
