# Playwright E2E (demos + ui-spec-demo + e2e-builder-harness)

End-to-end tests target three Angular apps: **`projects/demos`** (forms catalog on **4105**), **`demo/ui-spec-demo`** (ui-spec / UI render on **4106**), and **`projects/e2e-builder-harness`** (minimal builder-driven host on **4107**). Configuration lives at the repo root: `playwright.config.ts`.

## Prerequisites

- Node and **pnpm** (see root `package.json` / `packageManager`)
- Dependencies from the repository root (`pnpm install` or `npm install`). The **`postinstall`** hook installs Playwright **Chromium** into the local browser cache. Re-run manually with `pnpm run install:browsers` (or `npm run install:browsers`) if the browser is missing.
- GitHub Actions E2E still runs `playwright install chromium` explicitly; `postinstall` skips browser download when `CI=true` so deploy jobs do not pull Chromium.

## Run tests

```bash
pnpm run e2e
```

This runs `playwright test`, which starts the three dev servers via `webServer` (`start:demos` **4105**, `start:ui-spec-demo` **4106**, `start:e2e-builder-harness` **4107**) unless they are already running locally.

### Playwright UI

```bash
pnpm run e2e:ui
```

(`npm run e2e:ui` also works.) One command prepares Chromium, builds workspace libraries into `dist/` if they are missing, starts the three demo apps, then opens the UI. Extra Playwright args pass through (`npm run e2e:ui -- --project=chromium-demos`).

### CI parity

Same as GitHub Actions merge gate (retries, reporters):

```bash
pnpm run e2e:ci
```

(`CI=true` is set by the script; Playwright config uses it for retries and trace/screenshot policy.)

### Debug a single file

Exemplo (UI spec):

```bash
pnpm exec playwright test e2e/ui-spec-protocol-forms.spec.ts --project=chromium-ui-spec-demo --debug
```

Para novos testes de forms por builder, usa o ficheiro `*.spec.ts` correspondente (ver [`e2e/COVERAGE.md`](COVERAGE.md)) e o projeto `chromium-demos` ou `chromium-harness` conforme o `testMatch` em `playwright.config.ts`.

### Lint E2E TypeScript

```bash
pnpm run lint:e2e
```

## Extend scenarios

1. Add or reuse helpers under `e2e/helpers/` (`demos-forms-navigation.ts` / `demos-dialog-navigation.ts` / `demos-table-navigation.ts` for **demos**, `harness-forms-navigation.ts` for **e2e-builder-harness**).
2. For new **form** E2E, one **`*.spec.ts` per builder class** (see `e2e/COVERAGE.md`); host scenarios in the harness or demos and extend `harness-form-scenarios` / `forms-use-cases` as needed. Tick **`[x]`** in `e2e/COVERAGE.md` when the test exists; `e2e/COVERAGE-DETAILS.md` for routes only.
3. Follow naming and traceability in `specs/223-playwright-demo-e2e/contracts/e2e-scenario-contract.md`.
4. Keep merge-blocking tests **offline-safe** (no public-internet API calls); see feature spec FR-011.
5. For **@ngx-smz/core** form E2E, update the checklists in **`e2e/COVERAGE.md`**; long-form tables and routes live in **`e2e/COVERAGE-DETAILS.md`**. Stubs: `e2e/SCENARIO_MAP.md` and `e2e/BACKLOG.md` point to `COVERAGE.md`.

## Related docs

- **Coverage status (checklists):** `e2e/COVERAGE.md`
- **Details (routes, matrix, file list):** `e2e/COVERAGE-DETAILS.md`
- Feature spec and contracts: `specs/223-playwright-demo-e2e/`
- Redirect: `e2e/SCENARIO_MAP.md` → `e2e/COVERAGE.md`
- Redirect: `e2e/BACKLOG.md` → `e2e/COVERAGE.md`
