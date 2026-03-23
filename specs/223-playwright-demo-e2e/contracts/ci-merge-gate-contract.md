# Contract: CI merge gate (Playwright E2E)

## Triggers

Pull request workflows that run the **merge-blocking** E2E job MUST include path filters equivalent to:

- `projects/demos/**`
- `projects/ngx-smz-ui/**`
- `projects/ngx-smz-ui-layout/**`
- `e2e/**`
- `playwright.config.ts`
- Root `package.json` and lockfile
- Workflow file itself

**Safeguard**: On **`push`** to default branch (`main`), run the same job (or a documented subset) to catch indirect breaks (spec edge case: shared build tooling).

## Job requirements

| Requirement | Spec ref |
|-------------|----------|
| Chromium-class browser only | FR-009 |
| At most one retry | FR-010 |
| Failure artifacts uploaded | FR-012 |
| No external API dependency in MVP suite | FR-011 |

## Artifact bundle

On **failure**, CI MUST publish at least one of:

- Playwright HTML report + `test-results/` (traces, screenshots), or
- Equivalent archive containing trace and/or screenshot and log output identifying failing test.

**Success runs**: Full trace retention optional; document chosen policy in workflow comments.

## Commands

- **Install**: `pnpm install` (or frozen lockfile in CI).
- **Browsers**: `pnpm exec playwright install chromium` (not full `install` unless local docs say otherwise).
- **Test**: Single documented script, e.g. `pnpm run e2e:ci`, setting `CI=true`.

## Blocking policy

- Failed E2E job MUST fail the PR check (merge not green) per project policy (FR-004, FR-005).
