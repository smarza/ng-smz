# Quickstart: Playwright E2E (demos)

Prerequisites: **Node** compatible with Angular 21, **pnpm** (workspace package manager), repo dependencies installed (`pnpm install`).

## One-time setup

1. Install Playwright browsers (Chromium for merge parity):

   ```bash
   pnpm exec playwright install chromium
   ```

2. After `playwright.config.ts` and scripts exist (from implementation tasks):

   ```bash
   pnpm run e2e
   ```

   This should start **demos** (or rely on `webServer` in config) and run tests against `http://localhost:4105` (or the configured `baseURL`).

## Local development loop

1. Optional: run demos in one terminal:

   ```bash
   pnpm run start:demos
   ```

2. With `reuseExistingServer: true` when `CI` is unset, Playwright can attach to an already-running server—see config in `playwright.config.ts`.

3. Debug a single test:

   ```bash
   pnpm exec playwright test e2e/path/to.spec.ts --debug
   ```

## CI parity

- Set `CI=true` so retries and reporters match merge-blocking behavior.
- Use the same command as GitHub Actions (documented in `package.json` as `e2e:ci` when added).

## Where to add scenarios

- Tests: `e2e/` (exact layout from implementation).
- Demo routes/use cases: `projects/demos/src/...` (e.g. forms use-case catalog).
- Naming: follow `contracts/e2e-scenario-contract.md`.

## Troubleshooting

- **Port in use**: Stop other serves on **4105** or change `baseURL` + `start:demos` port consistently.
- **Flakes**: Prefer `expect(locator).toBeVisible()` and role-based locators; avoid `waitForTimeout` except as last resort.
- **Trace**: Open Playwright HTML report from `playwright-report/` after a failed local run.
