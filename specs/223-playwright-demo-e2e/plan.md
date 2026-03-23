# Implementation Plan: Playwright E2E for demos (builder use cases)

**Branch**: `223-playwright-demo-e2e` | **Date**: 2026-03-23 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/223-playwright-demo-e2e/spec.md` (including clarifications: path-filtered CI, Chromium-only merge gate, one retry, no external APIs in gated scenarios, failure artifacts required).

## Summary

Add **Playwright** end-to-end coverage for the **demos** Angular application (`projects/demos`), targeting **fluent builder** behaviors (forms and related UI) with an **MVP** of at least five independent scenarios, then a backlog toward full demo use-case parity. **Merge-blocking CI** runs the suite on pull requests that touch `projects/demos`, `projects/ngx-smz-ui`, or `projects/ngx-smz-ui-layout` (plus shared config paths as agreed), using **Chromium only**, **one retry**, **offline-safe** scenarios, and **retrievable artifacts** on failure. Implementation introduces a root-level Playwright config and test tree, npm/pnpm scripts, optional `data-testid` (or role-based) hooks in **demos only** where needed, and a CI workflow when none exists.

## Technical Context

**Language/Version**: TypeScript ~5.9, Angular ^21.1.x (workspace)  
**Primary Dependencies**: Angular CLI (`@angular/cli`, `@angular/build`), **@playwright/test** (to add), existing **demos** app consuming **@ngx-smz/core** / **@ngx-smz/layout**  
**Storage**: N/A (E2E state is ephemeral; traces/screenshots as CI artifacts)  
**Testing**: **Playwright** for E2E (constitution); existing Karma/Jasmine in libs out of scope for this feature  
**Target Platform**: Chromium (Playwright) on developer machines and Linux CI runners  
**Project Type**: Angular monorepo workspace (libraries + **demos** consumer app)  
**Performance Goals**: Full MVP suite completes in **under 15 minutes** on a representative machine (per spec SC-002); CI job within reasonable wall-clock for PR feedback  
**Constraints**: No external HTTP/API dependencies in merge-blocking scenarios (FR-011); merge gate Chromium-only (FR-009); at most one CI retry (FR-010); ESLint zero warnings on touched TypeScript  
**Scale/Scope**: MVP ≥5 scenarios (SC-001); expansion backlog for remaining demo use cases (FR-008, SC-005)

## Constitution Check

*GATE: Passed before Phase 0 research. Re-checked after Phase 1 design.*

- **Library-first**: E2E validates **demos** as the reference consumer; changes to **demos** only (test IDs, routes) do not alter **@ngx-smz/core** public API. Any future library change remains subject to Vitest + consumer validation per constitution.
- **ESLint**: New Playwright tests and any edited demos TypeScript must pass workspace ESLint with **zero warnings**.
- **TypeScript style**: Explicit modifiers/return types/braces on new code per constitution.
- **Docs**: No new public library API in this feature; **quickstart.md** documents contributor workflow.
- **Tests**: E2E via **Playwright** (mandated). Unit tests for libs are explicitly out of spec scope.
- **CHANGELOG**: Add entry only if user-visible behavior of published packages changes; pure test/demos harness may warrant a short note under maintenance—decide at implementation (minimal demos-only changes may be “internal tooling”).
- **Commits**: Regular commits per stage (infra → MVP tests → CI).

**Post-design check**: Design adds Playwright at repo root, tests under `e2e/` (or `tests/e2e/`), no duplicate E2E framework. No constitution violation; Complexity Tracking not required.

## Project Structure

### Documentation (this feature)

```text
specs/223-playwright-demo-e2e/
├── plan.md              # This file
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/           # Phase 1
└── tasks.md             # Created by /speckit.tasks (not this command)
```

### Source Code (repository root)

```text
projects/demos/                    # Showroom app under test (routes, use-case pages)
projects/ngx-smz-ui/               # @ngx-smz/core sources
projects/ngx-smz-ui-layout/      # @ngx-smz/layout sources
e2e/                             # NEW: Playwright tests, fixtures, helpers (path TBD in tasks; default e2e/)
playwright.config.ts               # NEW: webServer, projects (chromium), reporter, trace/screenshot on failure
package.json                       # NEW scripts: e2e, e2e:ci, playwright install
.github/workflows/               # NEW: e2e.yml (path-filtered) if no CI present
```

**Structure Decision**: Keep a **single Playwright project** at the repository root (standard for Angular CLI monorepos without Nx). The **demos** app is served via existing `pnpm start:demos` (`ng serve --project demos --port 4105 --no-hmr`) or equivalent `webServer` command in `playwright.config.ts`. Tests live under **`e2e/`** with one file per major scenario or feature area to match FR-003 naming clarity. No separate E2E-only application unless a later spike proves the showroom unusable (spec allows deferral).

## Complexity Tracking

> **None.** No exception to the constitution is required for this feature.
