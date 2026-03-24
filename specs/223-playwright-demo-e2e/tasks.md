---
description: "Task list for Playwright E2E demos (223-playwright-demo-e2e)"
---

# Tasks: Playwright E2E for demos (builder use cases)

**Input**: Design documents from `F:\Repositories\Lib\ng-smz\specs\223-playwright-demo-e2e\`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: This feature **is** Playwright E2E delivery; Vitest/unit tasks are **out of spec scope** (spec FR-006). All scenario work is Playwright-based.

**Organization**: Phases follow user stories from [spec.md](./spec.md) (US1–US3).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable (different files; no ordering dependency within the same checkpoint)
- **[Story]**: [US1], [US2], [US3] for user-story phases only

## Path Conventions

- Repository root: `F:\Repositories\Lib\ng-smz\`
- Demos app: `F:\Repositories\Lib\ng-smz\projects\demos\`
- E2E tests: `F:\Repositories\Lib\ng-smz\e2e\`

---

## Phase 1: Setup (shared infrastructure)

**Purpose**: Dependencies and folder layout for Playwright

- [X] T001 Add devDependency `@playwright/test` (workspace version aligned with Node) in `F:\Repositories\Lib\ng-smz\package.json`
- [X] T002 Create folder layout `F:\Repositories\Lib\ng-smz\e2e\forms\` and `F:\Repositories\Lib\ng-smz\e2e\helpers\`

---

## Phase 2: Foundational (blocking prerequisites)

**Purpose**: Playwright config, ignore rules, scripts, and lint for `e2e/` — **required before any user story**

**⚠️ CRITICAL**: No user story work should merge until this phase is complete (config + scripts runnable).

- [X] T003 Create `F:\Repositories\Lib\ng-smz\playwright.config.ts` with `webServer` running demos (e.g. `pnpm run start:demos`), `baseURL` `http://localhost:4105`, single **Chromium** project, `retries` for CI, `trace`/`screenshot` on failure, `reuseExistingServer` for local dev per [research.md](./research.md)
- [X] T004 [P] Append Playwright output paths (`test-results/`, `playwright-report/`, `blob-report/`, `.cache/playwright`) to `F:\Repositories\Lib\ng-smz\.gitignore`
- [X] T005 [P] Add root scripts `e2e` and `e2e:ci` (sets `CI=true`) and document `playwright install chromium` in script comments in `F:\Repositories\Lib\ng-smz\package.json`
- [ ] T006 Add `lint:e2e` script and ESLint glob for `e2e/**/*.ts` in `F:\Repositories\Lib\ng-smz\package.json` and extend `F:\Repositories\Lib\ng-smz\.eslintrc.js` with rules appropriate for Playwright test files (no new warnings)

**Checkpoint**: `pnpm exec playwright test` runs (may be empty or smoke); `pnpm run lint:e2e` passes

---

## Phase 3: User Story 1 — Reliable automated checks for builder-driven UI (Priority: P1) 🎯 MVP

**Goal**: MVP Playwright coverage (≥5 independent scenarios, SC-001) exercising **demos** forms/builder behaviors with pass/fail per scenario (spec User Story 1).

**Independent Test**: Run `pnpm run e2e`; each scenario in MVP scope passes or fails deterministically; intentional regression fails a specific test with actionable output.

- [X] T007 [US1] Add `F:\Repositories\Lib\ng-smz\e2e\helpers\demos-forms-navigation.ts` exporting typed helpers to open the forms demo area and select use cases by route or UI (align with actual routes in `F:\Repositories\Lib\ng-smz\projects\demos\src\app\`)
- [X] T008 [US1] Add minimal `data-testid` (or strengthen roles/labels) only where needed on demos forms pages under `F:\Repositories\Lib\ng-smz\projects\demos\src\app\pages\demos\forms\` per [contracts/e2e-scenario-contract.md](./contracts/e2e-scenario-contract.md) (no **@ngx-smz/core** public API change)
- [X] T009 [US1] Implement `F:\Repositories\Lib\ng-smz\e2e\forms\mvp-forms.spec.ts` with **at least five** `test(...)` blocks covering distinct builder/UI behaviors (visibility, validation, multiselect/checkbox interactions, layout/group smoke, etc.), all **offline-safe** (FR-011), using helpers from `F:\Repositories\Lib\ng-smz\e2e\helpers\demos-forms-navigation.ts`

**Checkpoint**: `pnpm run e2e` completes; MVP suite meets SC-001 and SC-002 targets; `pnpm run lint:e2e` is clean

---

## Phase 4: User Story 2 — Working E2E workflow for contributors (Priority: P1)

**Goal**: Documented local run, path-filtered CI with Chromium gate, one retry, failure artifacts (spec User Story 2, FR-005, FR-009–FR-012).

**Independent Test**: New contributor follows `e2e/README.md` and feature `quickstart.md`; PR touching `projects/demos` runs workflow; failed CI run has downloadable artifacts.

- [X] T010 [US2] Create `F:\Repositories\Lib\ng-smz\.github\workflows\e2e-demos.yml` implementing [contracts/ci-merge-gate-contract.md](./contracts/ci-merge-gate-contract.md) (pnpm install, `playwright install chromium`, `e2e:ci`, upload `playwright-report/` and `test-results/` on failure, path filters + `push` to `main` safeguard)
- [X] T011 [P] [US2] Update `F:\Repositories\Lib\ng-smz\specs\223-playwright-demo-e2e\quickstart.md` to match final scripts, ports, and CI parity commands
- [X] T012 [P] [US2] Add `F:\Repositories\Lib\ng-smz\e2e\README.md` describing how to run, debug (`--debug`), and extend scenarios (links to contracts folder)

**Checkpoint**: CI workflow file valid; documentation matches repository commands; artifact upload defined on failure

---

## Phase 5: User Story 3 — MVP first, then breadth (Priority: P2)

**Goal**: Traceable MVP inventory and backlog toward full demo coverage (spec User Story 3, FR-008, SC-005).

**Independent Test**: Reviewers can read backlog and map each MVP test to a builder capability and use-case id.

- [X] T013 [US3] Add `F:\Repositories\Lib\ng-smz\e2e\SCENARIO_MAP.md` listing each MVP `test` title, `useCaseId`/route, and builder capabilities exercised (per [data-model.md](./data-model.md))
- [X] T014 [US3] Add `F:\Repositories\Lib\ng-smz\e2e\BACKLOG.md` with remaining demo use cases / routes not yet covered by E2E, ordered by priority for future tasks

**Checkpoint**: SC-005 satisfied by maintained backlog file; naming conventions referenced for future specs

---

## Phase 6: Polish & cross-cutting concerns

**Purpose**: Quality gates and repo hygiene

- [ ] T015 [P] Add or skip a concise **CHANGELOG.md** entry in `F:\Repositories\Lib\ng-smz\CHANGELOG.md` for the E2E harness (tooling-only) per plan constitution note
- [X] T016 Run `pnpm run lint:e2e` and `pnpm run lint:demos` (if demos TS changed) and fix any warnings in touched files under `F:\Repositories\Lib\ng-smz\e2e\` and `F:\Repositories\Lib\ng-smz\projects\demos\`

---

## Dependencies & execution order

### Phase dependencies

| Phase | Depends on |
|-------|------------|
| Phase 1: Setup | — |
| Phase 2: Foundational | Phase 1 |
| Phase 3: US1 | Phase 2 |
| Phase 4: US2 | Phase 2; **recommended after Phase 3** so CI exercises non-empty MVP suite |
| Phase 5: US3 | Phase 3 (map real tests) |
| Phase 6: Polish | Phases 3–5 (as applicable) |

### User story dependencies

| Story | Dependency |
|-------|------------|
| **US1** | Foundational (Phase 2) only |
| **US2** | Foundational (Phase 2); practically **after US1** for meaningful CI |
| **US3** | **US1** (MVP tests exist to document) |

### Parallel opportunities

- After **T003** completes: **T004** and **T005** in parallel (different files)
- After **T003** completes: **T011** and **T012** can proceed in parallel with US1 implementation if docs use planned script names (or run after T005)
- **T015** and **T016** parallelizable only where touching different concerns (prefer single lint pass for T016)

---

## Parallel example: Phase 2 (after T003)

```bash
# T004: edit F:\Repositories\Lib\ng-smz\.gitignore
# T005: edit F:\Repositories\Lib\ng-smz\package.json
```

## Parallel example: Phase 4 (after T010 exists)

```bash
# T011: specs/223-playwright-demo-e2e/quickstart.md
# T012: e2e/README.md
```

---

## Implementation strategy

### MVP first (User Story 1)

1. Complete Phase 1–2 (Setup + Foundational)
2. Complete Phase 3 (US1) — **stop and validate** `pnpm run e2e` and lint
3. Then Phase 4 (US2) to wire CI and contributor docs

### Incremental delivery

1. **MVP**: Phases 1–3 deliver runnable, meaningful E2E value (SC-001, SC-002)
2. **Contributor + CI**: Phase 4
3. **Traceability**: Phase 5
4. **Polish**: Phase 6

### Suggested MVP scope

- **Includes**: Phase 1, Phase 2, Phase 3 (US1) — minimum shippable E2E value
- **Next**: Phase 4 (US2) before relying on CI for team

---

## Notes

- **Task ID** runs T001→T016 in order except where **[P]** allows parallel within the same phase after dependencies.
- **File paths** are absolute for clarity; relative paths in commits follow repo norms.
- Do not increase Playwright **retries** beyond **one** on CI (FR-010).
- Do not add merge-blocking scenarios that call external internet APIs (FR-011).
