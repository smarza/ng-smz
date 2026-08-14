# Quickstart: Playwright E2E (demos)

Prerequisites: **Node** compatible with Angular 21, **pnpm** (workspace package manager), repo dependencies installed (`pnpm install`).

## One-time setup

1. Install workspace dependencies from the repository root (`pnpm install` or `npm install`). **`postinstall`** downloads Playwright **Chromium**. If the browser is missing, run `pnpm run install:browsers`.

2. Run the suite (starts **demos** via Playwright `webServer` unless a dev server is already up):

   ```bash
   pnpm run e2e
   ```

   Tests use **`baseURL`** `http://localhost:4105` and the **`start:demos`** script (`ng serve --project demos --port 4105 --no-hmr`) as defined in root `playwright.config.ts` and `package.json`.

   With `reuseExistingServer: true` when `CI` is unset, you can run `pnpm run start:demos` in another terminal and reuse it.

## Local development loop

1. Optional: run demos in one terminal:

   ```bash
   pnpm run start:demos
   ```

2. Debug testes (ficheiros em `e2e/forms/` e convenção `e2e/COVERAGE.md`); com exemplos gerais ver `e2e/README.md`:

   ```bash
   pnpm exec playwright test e2e --project=chromium-demos --debug
   ```

## CI parity

Use the same entry point as GitHub Actions (`/.github/workflows/e2e-demos.yml`):

```bash
pnpm run e2e:ci
```

This sets `CI=true` (via `cross-env`) so retries and trace/screenshot behavior match the merge gate.

## Where to add scenarios

- Tests: `e2e/` (see `e2e/README.md`)
- Demo routes/use cases: `projects/demos/src/app/pages/demos/forms/` (e.g. `forms-use-cases.ts`)
- Naming: `specs/223-playwright-demo-e2e/contracts/e2e-scenario-contract.md`

## Troubleshooting

- **Port in use**: Stop other processes on **4105** or change `baseURL` in `playwright.config.ts` and `start:demos` port together.
- **Flakes**: Prefer `expect(locator).toBeVisible()` and role-based locators; avoid `waitForTimeout` except as a last resort.
- **Trace**: After a failed run, open the HTML report under `playwright-report/` or inspect `test-results/`.
