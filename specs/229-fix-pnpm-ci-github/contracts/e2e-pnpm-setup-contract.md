# Contract: pnpm setup for E2E Demos workflow

## Scope

Applies to the GitHub Actions workflow **E2E Demos (Playwright)** (file: `.github/workflows/e2e-demos.yml`, job: `e2e-demos`).

## Version source rule

| Rule ID | Requirement |
|---------|-------------|
| PV-001 | If the root `package.json` contains a `packageManager` field that pins pnpm, the **`pnpm/action-setup`** step MUST NOT also set `with.version` to a value that conflicts with that pin (including shorthand majors like `10` vs `10.26.1+sha512…`). |
| PV-002 | Preferred resolution: **omit** `with.version` on `pnpm/action-setup@v4` and rely on `packageManager` as the single source of truth. |
| PV-003 | A short comment on the `Setup pnpm` step SHOULD document PV-002 for future edits (FR-004). |

## Compatibility

| Item | Expectation |
|------|-------------|
| Node | Unchanged: `actions/setup-node@v4` with `node-version: '22'` and `cache: 'pnpm'`. |
| Install | `pnpm install --frozen-lockfile` remains the install command. |
| E2E command | `pnpm run e2e:ci` unchanged. |

## Verification

| Check | Pass criteria |
|-------|----------------|
| CI | `Setup pnpm` completes; job reaches `Install dependencies` without “Multiple versions of pnpm specified”. |
| Repeatability | Three consecutive workflow runs on the target branch succeed at the pnpm setup step (SC-001). |

## Relationship to other contracts

This document **specializes** the toolchain assumptions in `specs/223-playwright-demo-e2e/contracts/ci-merge-gate-contract.md` (install/browser/test commands). If those commands change globally, both contracts should stay aligned.
