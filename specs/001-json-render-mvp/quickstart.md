# Quickstart: develop @ngx-smz/json-render + demos

## Prerequisites

- Node **v22**, **pnpm** (see root `package.json` / `AGENTS.md`).
- Workspace path aliases: apps consume **`dist/`** builds for `@ngx-smz/core` and (after this feature) **`@ngx-smz/json-render`**.

## Build order (local)

1. **@ngx-smz/core**:  
   `npx ng build ngx-smz-ui --configuration development`

2. **@ngx-smz/json-render** (after scaffold exists):  
   `npx ng build ngx-smz-json-render --configuration development`  
   *(exact project name follows `angular.json` entry from implementation tasks)*

3. **demos** (integration):  
   `pnpm run start:demos`  
   App: **http://localhost:4105** (default).

If **`@ngx-smz/layout`** is not needed for json-render, skip its build unless demos or the feature imports it.

## Watch mode

- Terminal A: `pnpm run build-watch:smz-ui`  
- Terminal B: `pnpm run build-watch:smz-ui-layout` **only if** required by demos changes  
- Terminal C: `ng build <json-render-project> --watch --configuration development` once the library exists  
- Terminal D: `pnpm run start:demos`

## Running tests (once wired)

- **Vitest** (library unit): command will be documented in `package.json` after tasks (e.g. `pnpm exec vitest run projects/ngx-smz-json-render`).
- **Playwright** (E2E): `pnpm run e2e` or scoped project per `playwright.config.ts`.

## Lint

- Library sources: extend eslint command scope to `projects/ngx-smz-json-render/src/**/*.ts` when the folder exists (tasks).

## Where to read contracts

- [contracts/json-render-public-api.md](./contracts/json-render-public-api.md)
