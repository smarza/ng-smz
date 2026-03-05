# Tasks: Correção de Warnings ESLint no ngx-smz-ui

**Input**: Design documents from `/specs/221-fix-eslint-warnings/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Not requested in the feature specification; validation is via lint (zero problems), build, and demos app (constitution: preserve behavior when lib has no tests).

**Organization**: Tasks are grouped by user story to enable independent implementation and validation of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths or command scope in descriptions

## Path Conventions

- **Lib (scope of changes)**: `projects/ngx-smz-ui/src/` (TypeScript source)
- **Validation**: `projects/demos/` (build and run); repo root for npm commands

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish baseline and verify tooling before any code changes

- [x] T001 Generate baseline lint report: run `npm run lint:smz-ui` from repo root and (optional) save output to `eslint-baseline.txt` at repo root for later comparison
- [x] T002 Verify pre-change state: run `npm run lint:smz-ui` and `npm run build:demos` from repo root and confirm both complete (establishes that demos builds before corrections)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Apply all auto-fixable ESLint corrections in one pass; reduces problem count before manual work

**Checkpoint**: After this phase, run `npm run lint:smz-ui` to get new problem count; this count must only decrease in subsequent phases

- [x] T003 Apply ESLint auto-fix: run `npx eslint projects/ngx-smz-ui/src/**/*.ts --fix` from repo root; review diff across `projects/ngx-smz-ui/src` for unintended logic changes
- [x] T004 Run `npm run lint:smz-ui` from repo root and document the new problem count (periodic execution; baseline for remaining work)

---

## Phase 3: User Story 1 - Build limpo sem erros nem warnings (Priority: P1) — MVP

**Goal**: ESLint reports zero errors and zero warnings for ngx-smz-ui (SC-001).

**Independent Test**: Run `npm run lint:smz-ui` from repo root; output must report zero problems.

**Tip**: T005–T007 have broad scope; you may split by subdirectory (e.g. `lib/builders`, `lib/modules`, `lib/state`, `lib/common`) and run `npm run lint:smz-ui` after each batch.

- [x] T005 [US1] Fix all remaining **estilo** violations (indent, semi, brace-style, arrow-body-style, eqeqeq) in `projects/ngx-smz-ui/src`; run `npm run lint:smz-ui` after batch to verify count decreased
- [x] T006 [US1] Fix all remaining **tipagem** violations (@typescript-eslint/no-explicit-any, no-unsafe-*, explicit-module-boundary-types) in `projects/ngx-smz-ui/src`; preserve public API; run `npm run lint:smz-ui` after batch
- [x] T007 [US1] Fix all remaining **qualidade** violations (no-useless-constructor, no-shadow, no-unused-vars, no-console) in `projects/ngx-smz-ui/src`; run `npm run lint:smz-ui` after batch
- [x] T008 [US1] Run `npm run lint:smz-ui` from repo root and confirm zero errors and zero warnings (US1 checkpoint; SC-001)

---

## Phase 4: Resolve ngx-smz-ui build errors (intermediate)

**Goal**: ngx-smz-ui builds with zero errors and lint remains at zero warnings (SC-001, SC-003).

**Independent Test**: Run `npm run build-prod-smz-ui` and `npm run lint:smz-ui` from repo root; build must complete with zero errors and lint must report zero problems.

- [x] T009 Run build and document errors: run `npm run build-prod-smz-ui` from repo root; capture and document current build errors (baseline for fixes)
- [x] T010 Fix build errors in `projects/ngx-smz-ui/src` in batches (e.g. by category: imports, types, modules); after each batch run `npm run build-prod-smz-ui` and `npm run lint:smz-ui` to verify progress and avoid regressions (FR-005)
- [x] T011 Run lint and confirm zero: run `npm run lint:smz-ui` from repo root and confirm zero errors and zero warnings (checkpoint for this phase)

---

## Phase 5: User Story 2 - Comportamento da lib preservado (Priority: P1)

**Goal**: Corrections do not break the lib; consumers (demos) continue to work (SC-002, SC-003).

**Independent Test**: Build ngx-smz-ui and demos; run demos app and verify key flows.

- [x] T012 [US2] Build ngx-smz-ui: run `npm run build-prod-smz-ui` from repo root; fix any build failures introduced by lint corrections
- [x] T013 [US2] Build demos app: run `npm run build:demos` from repo root; fix any failures attributable to lib changes
- [ ] T014 [US2] Smoke-test demos: run `npm run start:demos` (e.g. http://localhost:4105); confirmar que a aplicação carrega (home) e pelo menos um fluxo principal funciona (ex.: navegação a um módulo ou tela de lista) — validação manual conforme constituição

---

## Phase 6: User Story 3 - Código mantível e sem overengineering (Priority: P2)

**Goal**: Corrections are minimal and maintainable; no unnecessary refactors (SC-004).

**Independent Test**: Code review of changed files: minimal types, no logic changes beyond what rules require.

- [x] T015 [US3] Review all changed files in `projects/ngx-smz-ui/src` for overengineering; ensure types are minimal (prefer existing types), no logic or structure changes beyond rule requirements (per FR-003, spec US3)

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final validation and cleanup

- [x] T016 Run full quickstart validation: `npm run lint:smz-ui` from repo root (expect 0 problems), `npm run build:demos` (expect success); document result
- [ ] T017 [P] Optional: Remove or archive `eslint-baseline.txt` at repo root if created in T001

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup — apply --fix once; blocks US1 manual work
- **User Story 1 (Phase 3)**: Depends on Foundational — resolve all remaining issues by category (estilo → tipagem → qualidade); run lint periodically
- **Phase 4 (Resolve ngx-smz-ui build errors)**: Depends on Phase 3 — run build, fix errors in batches, confirm lint zero
- **User Story 2 (Phase 5)**: Depends on Phase 4 — validate build and demos
- **User Story 3 (Phase 6)**: Depends on US1/Phase 4 and US2 — review for maintainability
- **Polish (Phase 7)**: Depends on US2 and US3 — final validation

### User Story Dependencies

- **US1 (P1)**: After Phase 2; no dependency on US2/US3. Delivers zero lint.
- **Phase 4 (intermediate)**: After US1 (Phase 3); delivers ngx-smz-ui build and lint zero. Phase 5 depends on Phase 4.
- **US2 (P1)**: After Phase 4 (build lib errors resolved). Validates behavior via build demos + smoke.
- **US3 (P2)**: After or in parallel with US2; review pass over changed code.

### Within Each User Story

- US1: Estilo → tipagem → qualidade (research order); run `npm run lint:smz-ui` after each batch.
- Phase 4: Run build and document errors (T009) → fix in batches with build+lint after each (T010) → confirm lint zero (T011).
- US2: Build lib (T012) → build demos (T013) → smoke run (T014).
- US3: Single review task over all changed files (T015).

### Parallel Opportunities

- T001 and T002 run in sequence (T002 verifies commands; T001 captures baseline).
- T012 and T013 are sequential (build lib then demos). T014 is manual after T013.
- T017 is [P] (optional cleanup). T015 (US3 review) can overlap with Phase 7 after US2 is done.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (baseline + verify commands)
2. Complete Phase 2: Foundational (--fix + new count)
3. Complete Phase 3: US1 (estilo → tipagem → qualidade until zero)
4. **STOP and VALIDATE**: Run `npm run lint:smz-ui` → 0 problems
5. Then complete Phase 4 (resolve ngx-smz-ui build errors: T009–T011), then US2 (build + demos) and US3 (review)

### Incremental Delivery

1. Setup + Foundational → reduced problem count
2. US1 completo → zero lint (MVP do objetivo principal)
3. Phase 4 completo → ngx-smz-ui build e lint zero
4. US2 → build e demos OK (comportamento preservado)
5. US3 → revisão de código (mantível)
6. Polish → validação final

### Notes

- Run `npm run lint:smz-ui` at the end of each batch (plan: execuções periódicas) to track progress and avoid regressions.
- Commit regularly by successful stage or by task (constitution VI. Regular Commits).
- Do not change `.eslintrc.js` or relax rules; only change code in `projects/ngx-smz-ui/src`.
- Overview and playground are out of scope; only **demos** is used for validation.
