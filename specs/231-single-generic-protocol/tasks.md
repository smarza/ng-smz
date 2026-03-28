---
description: "Task list for feature 231-single-generic-protocol"
---

# Tasks: Single generic json-render protocol (legacy removal)

**Input**: Design documents from `F:\Repositories\Lib\ng-smz\specs\231-single-generic-protocol\`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`

**Tests**: Vitest tasks included where **SC-005** and constitution require regression coverage; Playwright where E2E demos are in scope.

**CI**: Include **`.github/workflows/e2e-demos.yml`** when demos or path-mapped dependencies change (constitution Principle XI).

**Organization**: Tasks grouped by user story for independent increments.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no blocking dependencies on incomplete tasks in the same wave)
- **[Story]**: `US1`, `US2`, `US3` map to user stories in `specs/231-single-generic-protocol/spec.md`
- Every task includes at least one concrete file path

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Baseline context before code changes.

- [x] T001 Read `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` and `specs/231-single-generic-protocol/contracts/canonical-json-render-protocol.md` and use them as the implementation checklist for protocol shape and terminology
- [x] T002 [P] List current public exports from `projects/ngx-smz-ui-spec/src/public-api.ts` and `projects/ngx-smz-ui-spec-render/src/public-api.ts` for **SC-001** traceability review
- [x] T003 [P] Reconcile local validation steps with `specs/231-single-generic-protocol/quickstart.md` (Nx project names `ngx-smz-ui-spec`, `ngx-smz-ui-spec-render`, `ngx-smz-ui-spec-host` in `angular.json`)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Audits and call-chain understanding required before **all** user stories.

**⚠️ CRITICAL**: User story implementation should not start until this phase completes.

- [x] T004 Trace all consumers of `detectUiSpecificationDocumentShape` and `UiSpecificationDocumentShape` from `projects/ngx-smz-ui-spec-host/src/lib/catalog/ui-specification-document-shape.ts` (including `projects/ngx-smz-ui-spec-host/src/lib/catalog/convert-validated-ui-specification-to-smz-spec.ts`) and document the refactor plan for a single canonical protocol path
- [x] T005 [P] Audit dual-protocol or legacy branches in `projects/ngx-smz-ui-spec-render/src/lib/validation/validate-spec.ts` and `projects/ngx-smz-ui-spec/src/lib/validation/validate-ui-specification.ts`
- [x] T006 [P] Audit `projects/ngx-smz-ui-spec-render/src/lib/import/json-render-dev-to-smz.ts` for exports consumed outside that file and map removal or internalization targets per `specs/231-single-generic-protocol/research.md`

**Checkpoint**: Foundation ready — proceed to User Story 1.

---

## Phase 3: User Story 1 — One protocol, one mental model (Priority: P1) 🎯 MVP core

**Goal**: **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-host**, and **@ngx-smz/ui-spec-render** expose **one** canonical json-render protocol aligned with `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` (**FR-001**–**FR-004**, **FR-006**, **FR-007**).

**Independent Test**: Two candidate documents can be validated against **one** checklist derived from the normative doc; no required second “SMZ-only” interchange schema for the same screen (**spec.md** User Story 1).

### Tests for User Story 1

- [x] T007 [P] [US1] Vitest: extend or adjust `projects/ngx-smz-ui-spec-render/src/lib/validation/validate-spec.invalid.spec.ts` so invalid canonical-protocol fixtures still yield structured, diagnosable issues (**SC-005**)

### Implementation for User Story 1

- [x] T008 [US1] Align `projects/ngx-smz-ui-spec/src/lib/types/json-render-document.types.ts`, `projects/ngx-smz-ui-spec/src/lib/types/json-render-nested-element.types.ts`, and `projects/ngx-smz-ui-spec/src/lib/types/json-render-repeat.types.ts` with normative terminology (flat `elements`, string `root`, `children` as defined in `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`); update `projects/ngx-smz-ui-spec/src/public-api.ts` and JSDoc so public names match **FR-007**
- [x] T009 [US1] Refactor `projects/ngx-smz-ui-spec/src/lib/builders/json-render-nested-element-builder.ts` and `projects/ngx-smz-ui-spec/src/lib/builders/ui-specification-document-builder.ts` to produce canonical protocol documents only (**FR-002**)
- [x] T010 [US1] Remove or internalize MVP interchange types (`SmzJsonRenderSpec`, `SmzNode`, etc.) in `projects/ngx-smz-ui-spec-render/src/lib/types/json-render-spec.types.ts` and trim misleading exports from `projects/ngx-smz-ui-spec-render/src/public-api.ts` (**FR-002**, **FR-007**)
- [x] T011 [US1] Unify validation behavior in `projects/ngx-smz-ui-spec-render/src/lib/validation/validate-spec.ts` and `projects/ngx-smz-ui-spec/src/lib/validation/validate-ui-specification.ts` for a single protocol rule set (**FR-001**, **FR-002**)
- [x] T012 [US1] Collapse `projects/ngx-smz-ui-spec-host/src/lib/catalog/ui-specification-document-shape.ts` and update `projects/ngx-smz-ui-spec-host/src/lib/catalog/convert-validated-ui-specification-to-smz-spec.ts` so hosts do not require conversion between multiple **public** specification encodings (**FR-003**)
- [x] T013 [US1] Internalize or remove dual-shape helpers in `projects/ngx-smz-ui-spec-render/src/lib/import/json-render-dev-to-smz.ts`; update `projects/ngx-smz-ui-spec-render/src/public-api.ts` and `projects/ngx-smz-ui-spec-render/src/lib/import/json-render-dev-to-smz.spec.ts` accordingly (**FR-006**)

**Checkpoint**: Single-protocol types, validation, host path, and import surface are consistent with the normative doc.

---

## Phase 4: User Story 2 — No orphan MVP renderer (Priority: P1)

**Goal**: Remove **`SmzJsonRendererComponent`** and the **`smz-json-renderer`** selector from the codebase and public API; demos use host + render only (**FR-005**, **FR-009**, **SC-002**).

**Independent Test**: `projects/ngx-smz-ui-spec-render/src/public-api.ts` and repo-wide search show **no** supported export or primary doc path for the removed component; demo routes do not reintroduce a standalone json-render-only path (**spec.md** User Story 2).

### Tests for User Story 2

- [x] T014 [US2] Delete `projects/ngx-smz-ui-spec-render/src/lib/json-renderer/smz-json-renderer.component.spec.ts` and `projects/ngx-smz-ui-spec-render/src/lib/json-renderer/smz-json-renderer.component.invalid.spec.ts` and add or extend Vitest coverage under `projects/ngx-smz-ui-spec-host/` and/or `projects/ngx-smz-ui-spec-render/src/lib/validation/` for behaviors previously asserted by those tests (**FR-005**)

### Implementation for User Story 2

- [x] T015 [US2] Delete `projects/ngx-smz-ui-spec-render/src/lib/json-renderer/smz-json-renderer.component.ts`, `projects/ngx-smz-ui-spec-render/src/lib/json-renderer/smz-json-renderer.component.html`, and `projects/ngx-smz-ui-spec-render/src/lib/json-renderer/smz-json-renderer.component.scss`
- [x] T016 [US2] Remove `SmzJsonRendererComponent` from `projects/ngx-smz-ui-spec-render/src/public-api.ts` and fix all remaining imports under `projects/`, `demo/ui-spec-demo/`, and repository `e2e/` tests
- [x] T017 [P] [US2] Grep cleanup for `smz-json-renderer` / `SmzJsonRendererComponent` references in `projects/` and `demo/` (exclude historical `specs/` archives unless adding banners is handled in User Story 3)

**Checkpoint**: No orphan standalone renderer; regression coverage lives on the supported pipeline.

---

## Phase 5: User Story 3 — Documentation matches reality (Priority: P2)

**Goal**: Workspace docs, skills, and archived specs do not present a required parallel “SMZ-only” interchange or contradict `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` (**FR-008**, **SC-003**).

**Independent Test**: In-scope docs either describe the single generic protocol or carry an explicit **historical** marker (**spec.md** User Story 3).

### Implementation for User Story 3

- [x] T018 [P] [US3] Update or clearly mark historical `projects/ngx-smz-ui-spec-render/docs/especificacao_mvp_json-render.md` and point authors to `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`
- [x] T019 [P] [US3] Update `.cursor/skills/spec-generation/SKILL.md` and `.cursor/skills/builder-code/SKILL.md` to describe only the canonical protocol per **FR-008**
- [x] T020 [US3] Add historical banners or pointers in `specs/001-json-render-mvp/spec.md` and `specs/001-json-render-mvp/contracts/json-render-public-api.md` (and related MVP docs as needed) so they are not mistaken for current requirements
- [x] T021 [US3] Audit remaining markdown under `projects/ngx-smz-ui-spec-render/docs/` for dual-path or “SMZ JSON spec” language; align or disclaim per **FR-008**

**Checkpoint**: Documentation audit (**SC-003**) can pass for the touched scope.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Changelog, quality gates, CI, and consumer validation.

- [x] T022 Add breaking-change and migration entries to root `CHANGELOG.md` for **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-host**, and **@ngx-smz/ui-spec-render` per **A-001** and constitution Principle VIII
- [x] T023 [P] Run ESLint on affected TypeScript under `projects/ngx-smz-ui-spec/`, `projects/ngx-smz-ui-spec-host/`, and `projects/ngx-smz-ui-spec-render/` and resolve all warnings (**FR** from spec Engineering alignment)
- [x] T024 Run `nx run ngx-smz-ui-spec:build`, `nx run ngx-smz-ui-spec-render:build`, and `nx run ngx-smz-ui-spec-host:build` in dependency order per `specs/231-single-generic-protocol/quickstart.md`
- [x] T025 [P] Run `nx run ngx-smz-ui-spec:test`, `nx run ngx-smz-ui-spec-render:test`, and `nx run ngx-smz-ui-spec-host:test` (Vitest) and fix failures (**SC-004**)
- [x] T026 Run Playwright E2E for path-mapped demos per `.github/workflows/e2e-demos.yml` (or the documented local equivalent) after building path-mapped libraries (**SC-004**)
- [x] T027 Update `.github/workflows/e2e-demos.yml` pre-build steps and `paths:` filters **only if** `demo/ui-spec-demo` or E2E dependencies on built libraries change (constitution Principle XI)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundational)**: Depends on Phase 1 — **blocks** Phases 3–5
- **Phase 3 (US1)**: Depends on Phase 2
- **Phase 4 (US2)**: Depends on Phase 3 (renderer removal assumes single-protocol pipeline and imports from T008–T013 are settled)
- **Phase 5 (US3)**: Depends on Phase 4 for accurate “current product” wording (can start doc-only work in parallel with late Phase 4 only if writers coordinate — default **sequential after US2**)
- **Phase 6 (Polish)**: Depends on Phases 3–5 for the intended release slice

### User Story Dependencies

- **US1**: Starts after Foundational — no dependency on US2/US3
- **US2**: Starts after US1 — removes `SmzJsonRendererComponent` after protocol/unification work
- **US3**: Starts after US2 (recommended) so docs describe the post-removal stack

### Parallel Opportunities

- **Phase 1**: T002 and T003 in parallel
- **Phase 2**: T005 and T006 in parallel (after T004 starts or T004 completes — T004 is serial first if one person; T005/T006 parallel)
- **Phase 3**: T007 in parallel with early implementation only if tests target current behavior before refactors — prefer T007 before or alongside T011; **T007 parallel with T008–T010** when different files and tests compile
- **Phase 5**: T018 and T019 in parallel
- **Phase 6**: T023 and T025 in parallel after T024 succeeds

### Parallel Example: User Story 1

```text
# After T008–T010 branch exists:
Task: T007 Vitest in projects/ngx-smz-ui-spec-render/src/lib/validation/validate-spec.invalid.spec.ts
Task: T008 Types in projects/ngx-smz-ui-spec/src/lib/types/json-render-document.types.ts (different file from invalid spec)
```

---

## Implementation Strategy

### MVP scope (both P1 stories)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3 (US1) — single protocol in code
3. Complete Phase 4 (US2) — remove standalone renderer
4. **STOP and VALIDATE**: **SC-001**, **SC-002**, **SC-004**, **SC-005** for the code scope
5. Add Phase 5 (US3) for documentation acceptance (**SC-003**)
6. Phase 6 before merge

### Incremental delivery

- **US1 alone** delivers unified protocol but leaves the legacy component until **US2**
- **US1 + US2** delivers the feature spec’s P1 code outcomes; **US3** completes **FR-008** and auditability

### Suggested MVP for early integration

- **Minimum**: Phases **1–4** (Setup, Foundational, US1, US2) so the stack is single-protocol and the orphan renderer is gone
- **Full feature**: Phases **1–6**

---

## Notes

- [P] tasks must not edit the same file in the same wave without coordination
- Commit after each task or logical group (constitution Principle IX)
- Prefer keeping **invalid document** behavior structured and host-observable throughout (**Edge case** in `spec.md`)
