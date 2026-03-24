# Research: Playwright E2E for demos (223-playwright-demo-e2e)

## 1. Playwright placement and Angular dev server

**Decision**: Add `@playwright/test` at the **workspace root** with `playwright.config.ts` beside root `package.json`. Use Playwright **`webServer`** to start the **demos** app (reuse existing script `start:demos` → port **4105**).

**Rationale**: No Nx graph in this repo (Angular CLI workspace only); root-level Playwright matches official Angular+Playwright guidance and keeps one install for all projects. `webServer` ensures the app is up before tests without manual steps.

**Alternatives considered**:

- **Separate `projects/demos-e2e` package**: Rejected for MVP—extra scaffolding; spec prioritizes demos as integration surface without a second app.
- **Preview static `ng build` + `http-server`**: Possible for CI speed; adds complexity finding correct `browser` output folder for v21 application builder. Defer optimization until serve path is proven stable.

## 2. Chromium-only CI project

**Decision**: Define a single Playwright **`project`** (e.g. `chromium`) using `devices['Desktop Chrome']` or channel `chromium`. CI sets `CI=true` and runs only that project. Optional `firefox` / `webkit` projects commented or `grep`-excluded locally.

**Rationale**: Matches clarification (FR-009); minimizes install time (`npx playwright install chromium` in CI).

**Alternatives considered**: Full matrix on PR—rejected (spec).

## 3. Retries (FR-010)

**Decision**: Set Playwright **`retries: process.env.CI ? 1 : 0`** in config (or `1` globally if team prefers local parity). Document that flaky tests must be fixed, not re-retried indefinitely.

**Rationale**: Aligns with one automatic retry for merge-blocking runs; local fast feedback without retry is acceptable per spec.

## 4. CI path filters (FR-005)

**Decision**: Use GitHub Actions `paths` / `paths-ignore` (or equivalent) so workflows run when:

- `projects/demos/**`
- `projects/ngx-smz-ui/**`
- `projects/ngx-smz-ui-layout/**`
- `e2e/**`, `playwright.config.ts`, `package.json`, `pnpm-lock.yaml`, `.github/workflows/**`

Add **`workflow_dispatch`** for manual runs. Include **`push` to `main`** with full or same suite as safeguard for indirect breaks (spec edge case: shared build config).

**Rationale**: Implements “demos + in-scope libraries” without running E2E on unrelated edits.

## 5. Failure artifacts (FR-012)

**Decision**: `use: { trace: 'on-first-retry' }` or `trace: 'retain-on-failure'`, `screenshot: 'only-on-failure'`, `video: 'off'` (or `retain-on-failure` if storage allows). Upload `playwright-report/` and `test-results/` as CI artifacts on failure.

**Rationale**: Meets retrievable diagnostics with minimal storage for green runs.

## 6. Offline-safe scenarios (FR-011)

**Decision**: MVP tests target **forms** (and similar) use cases that use **in-memory** / static demo data only. Audit `forms-use-cases.ts` and routes for HTTP; exclude or mock any real remote calls before adding a scenario to the merge-blocking suite.

**Rationale**: Spec forbids public-internet API reliance for gated tests.

## 7. Stable selectors (FR-007)

**Decision**: Prefer **`getByRole`**, **`getByLabel`**, and **`getByTestId`** with **`data-testid`** added on **demos** wrappers only where roles/labels are ambiguous. Centralize prefix e.g. `data-testid="demo-forms-{useCaseId}"` in planning/tasks.

**Rationale**: Reduces flake from copy changes; aligns with spec edge case on localization.

## 8. MVP scenario selection (SC-001)

**Decision**: Pick **≥5** scenarios from high-value **builder** behaviors first, for example (final list in tasks):

- Visibility-driven fields (multiselect toggles visibility of other controls).
- Required validation on submit or blur.
- A multi-control flow (e.g. checkbox + dependent inputs).
- Layout or grouping smoke (one scenario).
- One “all inputs” or representative control-type check if stable.

**Rationale**: Covers risk areas named in FR-002 without boiling the ocean.

**Alternatives considered**: One test per use-case id in `forms-use-cases.ts`—deferred to backlog (FR-008).
