# Playwright E2E (demos + ui-spec-demo)

End-to-end tests target two Angular apps: **`projects/demos`** (forms demos on port **4105**) and **`demo/ui-spec-demo`** (JSON render + UI spec / UI render on port **4106**). Configuration lives at the repo root: `playwright.config.ts`.

## Prerequisites

- Node and **pnpm** (see root `package.json` / `packageManager`)
- Dependencies: `pnpm install` from the repository root
- Browsers (Chromium for merge parity with CI):

  ```bash
  pnpm exec playwright install chromium
  ```

## Run tests

```bash
pnpm run e2e
```

This runs `playwright test`, which starts both dev servers via `webServer` (`pnpm run start:demos` on **4105** and `pnpm run start:ui-spec-demo` on **4106**) unless servers are already running locally.

### CI parity

Same as GitHub Actions merge gate (retries, reporters):

```bash
pnpm run e2e:ci
```

(`CI=true` is set by the script; Playwright config uses it for retries and trace/screenshot policy.)

### Debug a single file

```bash
pnpm exec playwright test e2e/forms/mvp-forms.spec.ts --debug
```

### Lint E2E TypeScript

```bash
pnpm run lint:e2e
```

## Extend scenarios

1. Add or reuse helpers under `e2e/helpers/` (see `demos-forms-navigation.ts`).
2. Prefer `data-testid` on **demos** wrappers (`demo-forms-{useCaseId}`) and stable roles/labels.
3. Follow naming and traceability in `specs/223-playwright-demo-e2e/contracts/e2e-scenario-contract.md`.
4. Keep merge-blocking tests **offline-safe** (no public-internet API calls); see feature spec FR-011.

## Related docs

- Feature spec and contracts: `specs/223-playwright-demo-e2e/`
- Scenario map: `e2e/SCENARIO_MAP.md`
- Backlog: `e2e/BACKLOG.md`
