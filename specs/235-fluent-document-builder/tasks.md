---
description: "Task list for fluent end-to-end JsonRender document builder"
---

# Tasks: Fluent end-to-end JsonRender document builder

**Input**: Design documents from `F:\Repositories\Lib\ng-smz\specs\235-fluent-document-builder\`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/fluent-document-builder-public-api.md`, `quickstart.md`

**Tests**: Vitest tasks are included for **@ngx-smz/ui-spec** per constitution **Principle V** and feature spec. Typing **Principle XII** (no unsafe assertions; no `unknown` for known structures). **@ngx-smz/ui-spec** tasks **MUST NOT** add workspace library imports (**Principle XIII**).

**CI**: No change to **`.github/workflows/e2e-demos.yml`** expected unless demo import graph or path-mapped dependencies change; add a task only if implementation introduces a new dependency.

**Organization**: Tasks are grouped by user story (`spec.md`, priorities P1–P2) for independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no blocking dependencies)
- **[Story]**: US1 / US2 / US3 only on user-story phase tasks
- Every task includes a concrete file path

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirm design artifacts and scope before code changes.

- [ ] T001 Review `F:\Repositories\Lib\ng-smz\specs\235-fluent-document-builder\spec.md`, `F:\Repositories\Lib\ng-smz\specs\235-fluent-document-builder\plan.md`, and `F:\Repositories\Lib\ng-smz\specs\235-fluent-document-builder\contracts\fluent-document-builder-public-api.md` for acceptance criteria and public contracts.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared materialization so **new** terminal APIs (`build`, `buildSignal`) and **legacy** `Build()` cannot diverge.

**⚠️ CRITICAL**: User story work must not start until this phase completes **unless** a task explicitly depends only on T001.

- [ ] T002 Refactor `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\builders\ui-specification-document-builder.ts` to extract a **private** synchronous materialization helper (e.g. `materializeDocument()` or equivalent) that returns `JsonRenderSpecificationDocument | null` from current builder state; rewire existing `Build()` `computed` to use that helper so **runtime output is unchanged** before adding `root`/`child`.

**Checkpoint**: Foundation ready — `Build()()` behavior matches pre-refactor for existing tests in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\builders\builders-round-trip.spec.ts`.

---

## Phase 3: User Story 1 - Fluent document authoring (Priority: P1) 🎯 MVP

**Goal**: Document-first fluent `root`/`child` (scoped callbacks), synchronous `build()`, reactive `buildSignal()`, and deprecated `Build()` delegating to `buildSignal()` per **FR-1**, **FR-4**, **FR-5**.

**Independent Test**: `pnpm exec nx run ngx-smz-ui-spec:test` passes; a minimal fluent tree can be built from `createUiSpecificationDocumentBuilder()` through `build()` without `setRoot` on a separately constructed root.

### Implementation for User Story 1

- [ ] T003 [US1] Implement `root(elementId, kind, configure)` and nested `child(elementId, kind, configure?)` on `UiSpecificationDocumentBuilder` (and any scope type/helper) in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\builders\ui-specification-document-builder.ts` (or split to a colocated `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\builders\ui-specification-document-element-scope.ts` only if scope grows beyond ~100 lines); reuse `JsonRenderElementBuilder` / `createElement` internally; document interaction with `setRoot` (e.g. last write wins or `root` replaces) — **must match** `F:\Repositories\Lib\ng-smz\specs\235-fluent-document-builder\data-model.md` once finalized in code.
- [ ] T004 [US1] Add `build(): JsonRenderSpecificationDocument | null` and `buildSignal(): Signal<JsonRenderSpecificationDocument | null>` to `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\builders\ui-specification-document-builder.ts` using the shared materialization helper from **T002**; mark `Build()` with `@deprecated` and implement it as a thin delegate to `buildSignal()`; add JSDoc per **FR-4** / **SC-003**.
- [ ] T005 [US1] Export any new **public** types from `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\public-api.ts` only if required by consumers; update `public-api.ts` JSDoc comments that still reference only `Build()` for `createUiSpecificationDocumentBuilder`.

### Tests for User Story 1

- [ ] T006 [US1] Extend `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\builders\builders-round-trip.spec.ts` with Vitest cases that assert **deep equality** between (a) legacy `createElement` + `setRoot` + materialization and (b) new fluent `root`/`child` path for the same logical tree (include at least nested `child` order and optional `state` if exercised).

**Checkpoint**: Fluent API + tests green; MVP delivered.

---

## Phase 4: User Story 2 - Validation and error scenarios (Priority: P2)

**Goal**: Demonstrate readability on the **API validation errors** scenario and complete the login reference migration **FR-6** / **SC-003** / **SC-004**.

**Independent Test**: `pnpm exec nx run ui-spec-demo:build` succeeds; both reference functions produce documents equivalent to prior JSON fixtures (existing demo assertions or manual comparison per `quickstart.md`).

### Implementation for User Story 2

- [ ] T007 [US2] Refactor `buildLoginReferenceSpecificationThroughDocumentBuilder()` in `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo\src\app\pages\demos\ui-spec-ui-render\build-login-reference-specification.ts` to use the fluent `root`/`child` + `build()` API; update file JSDoc to reference `build()` instead of `Build()` where appropriate.
- [ ] T008 [US2] Refactor `buildApiValidationErrorsReferenceSpecificationThroughDocumentBuilder()` in `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo\src\app\pages\demos\ui-spec-ui-render\build-login-reference-specification.ts` to the same fluent pattern; keep output structure aligned with `assets/ui-spec/api-validation-errors-spec.json` semantics.

**Checkpoint**: Both mandated scenarios in **FR-6** use the new fluent API in demo code.

---

## Phase 5: User Story 3 - Safe migration for existing consumers (Priority: P2)

**Goal**: Legacy `setRoot`, `withChild`, and `Build()` remain functional; deprecation is visible; no mandatory rewrites in the same release **US3** acceptance.

**Independent Test**: Existing `builders-round-trip.spec.ts` legacy path still passes; `Build()` remains callable; `pnpm exec nx run ngx-smz-ui-spec:test` covers both fluent and legacy paths.

### Tests for User Story 3

- [ ] T009 [US3] Ensure `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\builders\builders-round-trip.spec.ts` explicitly retains coverage for **legacy** `setRoot` + `Build()` (or add a dedicated `it` block) so regressions are caught if `Build()` or `setRoot` behavior changes.

### Implementation for User Story 3

- [ ] T010 [US3] Verify `@deprecated` on `Build()` in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\builders\ui-specification-document-builder.ts` and `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\public-api.ts` mentions migration to `build()` / `buildSignal()`; no breaking removal of symbols.

**Checkpoint**: Migration story satisfied — additive release with soft deprecation only.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Changelog, authoring guidance, and workspace validation.

- [ ] T011 [P] Add **@ngx-smz/ui-spec** entry to `F:\Repositories\Lib\ng-smz\CHANGELOG.md` for new APIs (`root`, `child`, `build`, `buildSignal`) and `Build()` deprecation.
- [ ] T012 [P] Update `F:\Repositories\Lib\ng-smz\.cursor\skills\builder-code\SKILL.md` to show fluent document builder examples (`root`/`child`, `build()`).
- [ ] T013 [P] Update `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\docs\references\skills\builder-code\SKILL.md` to mirror `SKILL.md` changes.
- [ ] T014 Run `pnpm exec nx run ngx-smz-ui-spec:test` and `pnpm exec nx run ui-spec-demo:build` from `F:\Repositories\Lib\ng-smz` and fix any failures; confirm ESLint zero warnings on touched TypeScript per constitution.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies.
- **Phase 2 (Foundational)**: Depends on **T001**; **blocks** US1 implementation until **T002** completes.
- **Phase 3 (US1)**: Depends on **T002**; implement **T003**–**T005** then **T006** (or write **T006** first as failing tests, then **T003**–**T005** for TDD).
- **Phase 4 (US2)**: Depends on **T003–T005** (fluent API + `build`/`buildSignal` + exports available).
- **Phase 5 (US3)**: Depends on **T004** (deprecated `Build()` delegate to `buildSignal()`); **T009** can run after **T002** for legacy baseline coverage.
- **Phase 6 (Polish)**: Depends on desired user stories complete (minimum **US1** for MVP).

### User Story Dependencies

| Story | Priority | Depends on | Independent test |
|-------|----------|------------|------------------|
| US1 | P1 | After **T002** | `ngx-smz-ui-spec:test` + fluent builder equivalence |
| US2 | P2 | After US1 API | `ui-spec-demo:build` + demo scenarios |
| US3 | P2 | After **T004** | Legacy path still passes in Vitest |

### Parallel Opportunities

- **T011**, **T012**, **T013** in Phase 6 (different files).
- **T007** and **T008** could be parallelized if two developers split login vs validation functions (same file — **avoid** edit conflicts unless coordinated).

---

## Parallel Example: User Story 1

```text
# Sequential (recommended): T002 → T003 → T004 → T005 → T006.

# TDD variant: T006 (failing) → T003 → T004 → T005 → T006 (green).

# Parallel after T002 (if tests split by case):
Task: "Extend builders-round-trip.spec.ts with fluent vs legacy equivalence case A"
Task: "Extend builders-round-trip.spec.ts with fluent vs legacy equivalence case B (state)"
```

---

## Implementation Strategy

### MVP First (User Story 1 only)

1. Complete **T001**–**T002**.
2. Complete **T001**–**T006** (US1).
3. Run `pnpm exec nx run ngx-smz-ui-spec:test` — **STOP and VALIDATE**: fluent API works independently.

### Incremental Delivery

1. **MVP** (US1): Fluent API + unit parity tests + changelog can wait for polish phase.
2. **US2**: Migrate demo reference builders — **demo-visible** improvement.
3. **US3**: Harden legacy regression + deprecation messaging.
4. **Polish**: CHANGELOG + skills + full workspace commands.

### Parallel Team Strategy

- Developer A: **T002** → **T003**–**T006** (library).
- Developer B: After **T005**, **T007**–**T008** (demo) while A finishes **T006** (tests).
- Developer C: **T011**–**T014** (docs + validation) after API stabilizes.

---

## Notes

- [P] tasks = different files, no dependencies.
- **Do not** remove `Build()` or `setRoot` in this feature (major-version follow-up only).
- If scope typing requires a new file, keep **Principle XIII** — no workspace library imports in `projects/ngx-smz-ui-spec/`.

---

## Task summary

| Metric | Value |
|--------|------|
| **Total tasks** | 14 (T001–T014) |
| **Per user story** | US1: T003–T006 (4 tasks); US2: T007–T008 (2 tasks); US3: T009–T010 (2 tasks) |
| **Setup + Foundational** | T001–T002 (2 tasks) |
| **Polish** | T011–T014 (4 tasks) |
| **Parallel opportunities** | T011–T013 [P]; T007/T008 same-file (coordinate) |
| **MVP scope** | Phase 1–3 (T001–T006) + optional T011 when shipping |

**Format validation**: All tasks use `- [ ]`, sequential `T###` IDs, `[US#]` only on story-phase tasks, and absolute or repo-root `projects/` / `demo/` / `specs/` paths.
