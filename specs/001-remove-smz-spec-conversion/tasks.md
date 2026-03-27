# Tasks: Remove duplicate raw-to-renderer specification mapping

**Input**: Design documents from `F:\Repositories\Lib\ng-smz\specs\001-remove-smz-spec-conversion\`  
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: Vitest unit tasks for **@ngx-smz/ui-spec-render** and **@ngx-smz/ui-spec-host** per constitution; Playwright E2E when demo flows regress.

**CI**: Include **`.github/workflows/e2e-demos.yml`** update task only if build order or `paths:` filters change after implementation.

**Organization**: Tasks grouped by user story (US1–US4) after setup and foundation.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable (different files, no ordering dependency within the same checkpoint)
- **[USn]**: User story from [spec.md](./spec.md)

---

## Phase 1: Setup (shared infrastructure)

**Purpose**: Baseline workspace and reference materials before code changes.

- [x] T001 Verify local build order against `F:\Repositories\Lib\ng-smz\specs\001-remove-smz-spec-conversion\quickstart.md` (Nx graph / `project.json` for **ngx-smz-ui-spec-render** → **ngx-smz-ui-spec-host** → demos).
- [x] T002 [P] Skim `F:\Repositories\Lib\ng-smz\specs\001-remove-smz-spec-conversion\contracts\public-api-migration.md` and list concrete symbols to remove/rename before editing `projects/ngx-smz-ui-spec-host/src/public-api.ts` and `projects/ngx-smz-ui-spec-render/src/public-api.ts`.

---

## Phase 2: Foundational (blocking prerequisites)

**Purpose**: Single **protocol catalog** and **protocol-only** normalization path so no user story reintroduces `mapNestedSpecificationNodeToSmzNode` or `smz.*` element types.

**Checkpoint**: Catalog + import path updated — then US1–US4 can proceed in parallel by team, with US1 as the critical path.

- [x] T003 Introduce or wire a **single protocol/catalog source of truth** for element `type` strings (replacing renderer-local `SmzNodeType` / `SMZ_KNOWN_NODE_TYPES` / `isSmzNodeType` as the authority), in `projects/ngx-smz-ui-spec` and/or `projects/ngx-smz-ui-spec-render/src/lib/` per [research.md](./research.md).
- [x] T004 Refactor `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\import\json-render-dev-to-smz.ts` (and rename if spec/research dictates) so flat → nested normalization **preserves protocol `type` strings** and **does not** call `mapNestedSpecificationNodeToSmzNode` from `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\protocol\map-protocol-to-smz-tree.ts`.
- [x] T005 Remove or replace `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\protocol\map-protocol-to-smz-tree.ts` SMZ-shaping exports; keep only non-renaming helpers if any remain (per [research.md](./research.md)).
- [x] T006 Update `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\validation\validate-spec.ts` to use the catalog from T003 instead of `isSmzNodeType` from `json-render-spec.types.ts`.
- [x] T007 Update `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-host\src\lib\catalog\supported-ui-render-kinds.ts` to use the same catalog as T003 (remove dependency on `isSmzNodeType` from **@ngx-smz/ui-spec-render**).

---

## Phase 3: User Story 1 — Single specification path (Priority: P1) — MVP

**Goal**: Host passes **validated** canonical protocol document to render **without** mandatory `convertValidatedUiSpecificationToSmzJsonRenderSpec` / SMZ nested tree as interchange (**FR-001**, **FR-002**).

**Independent test**: End-to-end host → render with no separate SMZ conversion step; `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts` hot path does not call removed conversion API.

### Tests for User Story 1

- [x] T008 [P] [US1] Update Vitest `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-host\src\lib\catalog\convert-validated-ui-specification-to-smz-spec.spec.ts` for new contract (remove or replace expectations for SMZ-only tree).
- [x] T009 [P] [US1] Update Vitest `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-host\src\lib\integration\bindings-actions.spec.ts` to stop building `smzSpec` via old converter if that API is removed.

### Implementation for User Story 1

- [x] T010 [US1] Change `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-host\src\lib\renderer\ui-declarative-renderer.component.ts` to pass validated/protocol-normalized input per **FR-001** (no mandatory SMZ conversion on hot path).
- [x] T011 [US1] Remove or replace `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-host\src\lib\catalog\convert-validated-ui-specification-to-smz-spec.ts` and update `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-host\src\public-api.ts` exports and JSDoc.

**Checkpoint**: MVP — validated spec → renderer without SMZ interchange layer.

---

## Phase 4: User Story 2 — Protocol-aligned naming (Priority: P2)

**Goal**: Dispatch and public types use **protocol** names (`Form`, …), not `smz.form` / `SmzNodeType` (**FR-003**, **FR-004**, **FR-007**–**FR-010**).

**Independent test**: `smz-json-node-host` `@case` values and `public-api` exports align with `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`.

### Tests for User Story 2

- [x] T012 [P] [US2] Update Vitest `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\import\json-render-dev-to-smz.spec.ts` for renamed normalize API and protocol `type` preservation.

### Implementation for User Story 2

- [x] T013 [P] [US2] Refactor `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\types\json-render-spec.types.ts` — remove `SmzNodeType` / `SMZ_KNOWN_NODE_TYPES` as parallel catalog; rename `SmzJsonRenderSpec` / `SmzNode` per [contracts/public-api-migration.md](./contracts/public-api-migration.md).
- [x] T014 [US2] Update `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\public-api.ts` to match renames and removed exports (**FR-010**).
- [x] T015 [P] [US2] Update `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\registry\node-registry.ts` to key dispatch by protocol element kinds from T003.
- [x] T016 [P] [US2] Update `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\nodes\fields\field-node-types.ts` for protocol types.
- [x] T017 [US2] Update `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\nodes\smz-json-node-host.component.html` — `@case` / `@switch` use protocol strings (e.g. `Form`), not `smz.form`.
- [x] T018 [US2] Adjust `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\nodes\smz-json-node-host.component.ts` for template and typing changes.

**Checkpoint**: Naming and registry aligned with protocol vocabulary.

---

## Phase 5: User Story 3 — Structured failure for unimplemented types (Priority: P3)

**Goal**: **FR-015** — unimplemented node type at render → **structured, observable error** (not silent skip / not success-with-placeholder).

**Independent test**: Vitest (or host integration) asserts failure outcome when dispatch hits unknown/unimplemented type.

### Tests for User Story 3

- [x] T019 [P] [US3] Add or extend Vitest in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\nodes\` (new `*.spec.ts` or existing) to cover unimplemented type → structured error / host-visible failure path.

### Implementation for User Story 3

- [x] T020 [US3] Implement **FR-015** in render path (e.g. `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\nodes\smz-json-node-host.component.ts` and/or registry) and ensure host surfaces failure where `UiDeclarativeRendererComponent` exposes outcomes.

**Checkpoint**: Failure policy matches [spec.md](./spec.md) Clarifications session.

---

## Phase 6: User Story 4 — Documentation & skills (Priority: P2)

**Goal**: **FR-013**, **FR-014**, **SC-005** — library docs, JSDoc, workspace specs, Cursor skills, audit log.

**Independent test**: `documentation-audit-log.md` lists all reviewed files with status; spot-check no primary narrative for removed SMZ interchange.

### Implementation for User Story 4

- [x] T021 [US4] Audit and update `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\docs\json-render-documentation.md` (normative protocol; remove SMZ-internal interchange as author-facing truth where applicable).
- [x] T022 [P] [US4] Audit and update package README and `projects/ngx-smz-ui-spec-render/docs/**/*.md`, `projects/ngx-smz-ui-spec-host/**/*.md` docs as applicable (integration wording only).
- [x] T023 [P] [US4] Update public JSDoc on `projects/ngx-smz-ui-spec-host/src/public-api.ts` and `projects/ngx-smz-ui-spec-render/src/public-api.ts` for new pipeline and migrations.
- [x] T024 [P] [US4] Update `F:\Repositories\Lib\ng-smz\.cursor\skills\spec-generation\SKILL.md` and `F:\Repositories\Lib\ng-smz\.cursor\skills\builder-code\SKILL.md` per **FR-014**.
- [ ] T025 [US4] Update targeted workspace specs under `F:\Repositories\Lib\ng-smz\specs\` that still describe `SmzJsonRenderSpec` as normative interchange (e.g. legacy MVP docs) — mark historical or fix narrative.
- [x] T026 [US4] Create `F:\Repositories\Lib\ng-smz\specs\001-remove-smz-spec-conversion\documentation-audit-log.md` listing reviewed surfaces and status (**SC-005**).

**Checkpoint**: Documentation consistency criterion met.

---

## Phase 7: Polish & cross-cutting

**Purpose**: Changelog, lint, demos, CI.

- [x] T027 Finalize `F:\Repositories\Lib\ng-smz\CHANGELOG.md` entries for **@ngx-smz/ui-spec-render** and **@ngx-smz/ui-spec-host** (breaking changes and migration pointers).
- [x] T028 [P] Run ESLint on affected projects — **zero warnings** on touched TypeScript.
- [x] T029 Build path-mapped libraries and at least one consumer demo per `F:\Repositories\Lib\ng-smz\specs\001-remove-smz-spec-conversion\quickstart.md` (**FR-006**, **SC-004**).
- [ ] T030 [P] Run Playwright E2E for demos workflow if declarative paths changed; fix or update `F:\Repositories\Lib\ng-smz\.github\workflows\e2e-demos.yml` **only if** Principle XI requires new pre-build steps or `paths:` filters.

---

## Dependencies & execution order

### Phase dependencies

| Phase | Depends on |
|-------|------------|
| 1 Setup | — |
| 2 Foundational | Phase 1 |
| 3 US1 | Phase 2 |
| 4 US2 | Phase 2 (strong coupling: often same PR as US1 after T003–T007) |
| 5 US3 | Phase 4 preferred (dispatch stable); minimum: Phase 2 + node host exists |
| 6 US4 | Can start after Phase 3 for technical accuracy; complete after code stabilizes |
| 7 Polish | Phases 3–6 desired scope |

### User story dependencies

- **US1 (P1)**: After Foundational — **MVP**.
- **US2 (P2)**: Overlaps US1; complete types/template/registry after normalize path lands.
- **US3 (P3)**: After node dispatch uses protocol types (US2) for coherent **FR-015** tests.
- **US4 (P2)**: Run final doc pass after API names settle (late Phase 4 / Phase 7).

### Parallel opportunities

- T002 parallel with T001.
- T008 ∥ T009 (different spec files).
- T012 ∥ T013 ∥ T015 ∥ T016 (after T014 exports if needed — adjust: T013 before T014 if exports depend on types).
- T019 parallel with prep for T020.
- T021 ∥ T022 ∥ T023 ∥ T024 (docs/skills).
- T028 ∥ T030 (lint vs CI) after code complete.

**Note**: T013 → T014 order: types before `public-api.ts` re-exports.

---

## Parallel example: User Story 2 (after T013–T014)

```text
T015 node-registry.ts
T016 field-node-types.ts
T012 json-render-dev-to-smz.spec.ts
```

---

## Implementation strategy

### MVP first (User Story 1 only)

1. Complete Phase 1–2.  
2. Complete Phase 3 (US1).  
3. **Stop and validate**: demo render path without conversion API on host hot path.

### Incremental delivery

1. Foundation (catalog + protocol normalize).  
2. US1 + US2 (pipeline + naming) — core release.  
3. US3 (failure policy).  
4. US4 (docs + audit log).  
5. Polish (changelog, E2E, CI).

---

## Task summary

| Metric | Value |
|--------|--------|
| **Total tasks** | 30 |
| **US1** | 4 implementation + 2 tests (T008–T011) |
| **US2** | 7 implementation + 1 test (T012–T018) |
| **US3** | 1 implementation + 1 test (T019–T020) |
| **US4** | 6 documentation tasks (T021–T026) |
| **Setup / Foundation / Polish** | T001–T007, T027–T030 |

**Suggested MVP scope**: Phase 1–3 (T001–T011) plus minimal type renames if blocking compile.

**Format validation**: All tasks use `- [ ]`, sequential **T001–T030**, story labels on US phases, **[P]** only where parallel, and **absolute or repo-root-relative paths** in descriptions.


