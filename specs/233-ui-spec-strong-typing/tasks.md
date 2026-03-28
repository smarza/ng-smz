---

description: "Task list for feature 233-ui-spec-strong-typing"

---

# Tasks: Strong typing for UI specification element types

**Input**: Design documents from `/specs/233-ui-spec-strong-typing/`  
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/ui-spec-protocol-kinds-contract.md](./contracts/ui-spec-protocol-kinds-contract.md), [quickstart.md](./quickstart.md)

**Tests**: Vitest tasks included for **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-host**, **@ngx-smz/ui-spec-render** (constitution Principle V). Playwright only if **demo/ui-spec-demo** E2E or CI workflows require updates.

**CI**: Include tasks to verify **`.github/workflows/e2e-demos.yml`** (pre-build order, `paths:`) per constitution Principle XI when library build order or touched paths change.

**Organization**: Tasks are grouped by user story ([US1]–[US4]) from [spec.md](./spec.md).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks in the same phase)
- **[Story]**: User story label (US1…US4) only on user-story phase tasks

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Peer dependency and TypeScript resolution so **@ngx-smz/ui-spec** can import from **@ngx-smz/ui-spec-render** per [research.md](./research.md).

- [x] T001 Add `peerDependencies` and `devDependencies` entry for `@ngx-smz/ui-spec-render` in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\package.json` (semver aligned with `ngx-smz-ui-spec-host`).

- [x] T002 [P] Ensure `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\tsconfig.lib.json` and `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\tsconfig.lib.prod.json` resolve `@ngx-smz/ui-spec-render` for library compilation (workspace paths or `rootDir`/`paths` as used by the project).

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: **@ngx-smz/ui-spec-render** MUST build before **@ngx-smz/ui-spec**; workspace path mappings verified.

**⚠️ CRITICAL**: No user story implementation should proceed until **T004** succeeds.

- [x] T003 Verify `f:\Repositories\Lib\ng-smz\tsconfig.json` path mappings include `@ngx-smz/ui-spec-render` → `./dist/ngx-smz-ui-spec-render` and `@ngx-smz/ui-spec` → `./dist/ngx-smz-ui-spec`.

- [x] T004 Run `npx ng build ngx-smz-ui-spec-render --configuration development` from `f:\Repositories\Lib\ng-smz` and fix any blocker so `dist/ngx-smz-ui-spec-render` is available for downstream builds (see [quickstart.md](./quickstart.md)).

**Checkpoint**: Foundation ready — user story work can begin.

---

## Phase 3: User Story 1 — Safe authoring of element trees (Priority: P1) 🎯 MVP

**Goal**: [spec.md](./spec.md) — Element kinds constrained at authoring time; `JsonRenderElementNode` and builders use `JsonRenderProtocolElementKind` (**FR-001**, **FR-002**).

**Independent Test**: Invalid element kind literals fail TypeScript compilation; `createElement('id', 'Page')` still builds; `npx ng build ngx-smz-ui-spec` succeeds.

### Implementation for User Story 1

- [x] T005 [US1] Change `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\types\json-render-element.types.ts` so `type` is `JsonRenderProtocolElementKind` imported from `@ngx-smz/ui-spec-render` (per [data-model.md](./data-model.md)).

- [x] T006 [US1] Update `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\builders\json-render-element-builder.ts`: constructor parameter and `createElement(id, type)` use `JsonRenderProtocolElementKind`; remove unsafe `as JsonRenderElementNode` casts if no longer needed.

- [x] T007 [US1] Update `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\validation\validate-json-render-protocol.ts` and/or `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\validation\validate-ui-specification.ts` to treat non-protocol `element['type']` strings as validation failures using `isJsonRenderProtocolElementKind` from `@ngx-smz/ui-spec-render` (**FR-005** alignment for flat spec validation).

- [x] T008 [US1] Re-export `JsonRenderProtocolElementKind` (and optionally `JSON_RENDER_PROTOCOL_ELEMENT_KINDS`) from `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\public-api.ts` with JSDoc pointing to `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` per [contracts/ui-spec-protocol-kinds-contract.md](./contracts/ui-spec-protocol-kinds-contract.md).

- [x] T009 [P] [US1] Update `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\builders\builders-round-trip.spec.ts` for the new typings.

- [x] T010 [P] [US1] Update `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\validation\validate-ui-specification.spec.ts` if validation messages or cases change for unknown element kinds.

- [x] T011 [US1] Run `npx ng build ngx-smz-ui-spec --configuration development` from `f:\Repositories\Lib\ng-smz` and fix compile errors.

- [x] T012 [P] [US1] Run `npx ng test ngx-smz-ui-spec` (Vitest) from `f:\Repositories\Lib\ng-smz` and fix failures.

**Checkpoint**: User Story 1 complete — **@ngx-smz/ui-spec** is protocol-typed and validates element kinds at runtime.

---

## Phase 4: User Story 2 — One protocol, no drift (Priority: P2)

**Goal**: [spec.md](./spec.md) — No duplicate canonical kind lists in **@ngx-smz/ui-spec**; single source of truth (**FR-003**, **SC-002**, **SC-004**).

**Independent Test**: Grep shows no second hand-maintained `Page`|`Form`|… union in `projects/ngx-smz-ui-spec` except imports from `@ngx-smz/ui-spec-render`.

### Implementation for User Story 2

- [x] T013 [US2] Audit `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\` for duplicate protocol kind literals or string unions; refactor any stragglers to use `JsonRenderProtocolElementKind` / `JSON_RENDER_PROTOCOL_ELEMENT_KINDS` imports.

- [x] T014 [US2] Add or adjust short package-level documentation in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\README.md` (or `public-api.ts` header JSDoc) stating that element kinds are defined in **@ngx-smz/ui-spec-render** and peer dependency is required.

**Checkpoint**: User Story 2 complete — drift risk documented and audited.

---

## Phase 5: User Story 3 — Consumers keep working (Priority: P2)

**Goal**: [spec.md](./spec.md) — Demo and in-repo call sites compile with stricter typings (**FR-004**, **SC-003**).

**Independent Test**: `npx ng build ui-spec-demo --configuration development` succeeds; reference screens behave as before.

### Implementation for User Story 3

- [x] T015 [US3] Update `f:\Repositories\Lib\ng-smz\demo\ui-spec-demo\src\app\pages\demos\ui-spec-ui-render\build-login-reference-specification.ts` (and any other `createElement` imports under `f:\Repositories\Lib\ng-smz\demo\ui-spec-demo\` found via grep) to satisfy `JsonRenderProtocolElementKind`.

- [x] T016 [US3] Run `npx ng build ui-spec-demo --configuration development` from `f:\Repositories\Lib\ng-smz` after building `ngx-smz-ui-spec-render`, `ngx-smz-ui-spec`, and `ngx-smz-ui-spec-host` per [quickstart.md](./quickstart.md).

**Checkpoint**: User Story 3 complete — demo consumer builds.

---

## Phase 6: User Story 4 — Protocol-only host (Priority: P2)

**Goal**: [spec.md](./spec.md) — **@ngx-smz/ui-spec-host** does not treat `smz.*` as supported kinds (**FR-007**, **SC-005**).

**Independent Test**: `isSupportedUiRenderKind('smz.page')` is `false`; `isSupportedUiRenderKind('Page')` is `true`; Vitest `unsupported-kind.spec.ts` reflects new behavior.

### Implementation for User Story 4

- [x] T017 [US4] Remove `LEGACY_SMZ_FLAT_ELEMENT_TYPES` and legacy branch from `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-host\src\lib\catalog\supported-ui-render-kinds.ts`; delegate to `isJsonRenderProtocolElementKind` from `@ngx-smz/ui-spec-render` only.

- [x] T018 [US4] Update `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-host\src\lib\catalog\unsupported-kind.spec.ts` for protocol-only support and legacy `smz.*` expecting unsupported catalog issues.

- [x] T019 [P] [US4] Update `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-host\src\lib\renderer\spec-replace.spec.ts` (and any host spec under `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-host\` that uses `smz.*` flat types) to use protocol `type` only or assert `render_unsupported` where legacy payloads are tested.

- [x] T020 [US4] Update JSDoc on `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-host\src\public-api.ts` for `isSupportedUiRenderKind` / `collectUnsupportedCatalogKindIssues` per [contracts/ui-spec-protocol-kinds-contract.md](./contracts/ui-spec-protocol-kinds-contract.md).

- [x] T021 [US4] Run `npx ng build ngx-smz-ui-spec-host --configuration development` from `f:\Repositories\Lib\ng-smz`.

- [x] T022 [P] [US4] Run `npx ng test ngx-smz-ui-spec-host` (Vitest) from `f:\Repositories\Lib\ng-smz` and fix failures.

**Checkpoint**: User Story 4 complete — host catalog is protocol-only.

---

## Phase 7: `@ngx-smz/ui-spec-render` — Legacy normalization (cross-cutting)

**Purpose**: Align `normalizeJsonRenderTreeInput` with [research.md](./research.md) §5: default path protocol-only; optional explicit migration export; update tests that still use `smz.*` as primary interchange.

**Independent Test**: `npx ng build ngx-smz-ui-spec-render` and `npx ng test ngx-smz-ui-spec-render` pass; no silent default upgrade of `smz.*` unless explicitly documented API.

- [x] T023 Refactor `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\import\normalize-json-render-tree-input.ts`: either **(A)** protocol-only on default export and add `migrateLegacySmzFlatSpecification` (or equivalent) for explicit migration, or **(B)** remove legacy conversion and migrate all call sites/tests to protocol `type` only — document choice in file JSDoc.

- [x] T024 [P] Update `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\validation\validate-spec.spec.ts` and `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\validation\validate-spec.invalid.spec.ts` for `smz.*` vs protocol expectations per T023.

- [x] T025 [P] Search `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\` for `smz.` and update remaining fixtures or imports to match the chosen normalization strategy.

- [x] T026 Run `npx ng build ngx-smz-ui-spec-render --configuration development` from `f:\Repositories\Lib\ng-smz`.

- [x] T027 Run `npx ng test ngx-smz-ui-spec-render` (Vitest) from `f:\Repositories\Lib\ng-smz`.

**Checkpoint**: Render package tests and normalization contract aligned with host and spec.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Changelog, CI, ESLint, and [quickstart.md](./quickstart.md) validation.

- [x] T028 [P] Add breaking-change and migration entries for **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-host**, and **@ngx-smz/ui-spec-render** in `f:\Repositories\Lib\ng-smz\CHANGELOG.md` (**FR-006**, constitution Principle VIII).

- [x] T029 [P] Update `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-host\README.md` (if present) or host-facing notes for protocol-only `smz.*` removal.

- [x] T030 Review `f:\Repositories\Lib\ng-smz\.github\workflows\e2e-demos.yml`: ensure build steps list `ngx-smz-ui-spec-render` before `ngx-smz-ui-spec` and `ngx-smz-ui-spec-host` when `ui-spec-demo` is built; update `paths:` filters if new files under `projects/ngx-smz-ui-spec` should trigger the workflow.

- [x] T031 Run ESLint on affected TypeScript scope per workspace config (e.g. `projects/ngx-smz-ui-spec`, `projects/ngx-smz-ui-spec-host`, `projects/ngx-smz-ui-spec-render`) and resolve **zero** warnings (constitution Principle II).

- [x] T032 Execute manual verification steps from `f:\Repositories\Lib\ng-smz\specs\233-ui-spec-strong-typing\quickstart.md` (build order, host behavior, demo).

- [x] T033 [P] If Playwright E2E covers **ui-spec-demo** and fails on API changes, update tests under `f:\Repositories\Lib\ng-smz\` (e.g. `e2e/` or project-specific E2E) or document no change required.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)** → **Phase 2 (Foundational)** → **Phase 3 (US1)** → **Phases 4–7** (US2–US4 can start after US1 for types; **US4** and **Phase 7** need **@ngx-smz/ui-spec** / host builds coherent — recommended order: **US1 → US2 → US3 → US4 → Phase 7**).
- **Phase 8 (Polish)** depends on Phases 3–7.

### User Story Dependencies

| Story | Depends on | Notes |
|-------|------------|--------|
| **US1** | Foundational (Phase 2) | MVP: typing + validation in **@ngx-smz/ui-spec** |
| **US2** | US1 | Audit assumes new imports are in place |
| **US3** | US1 | Demo needs built **@ngx-smz/ui-spec** |
| **US4** | US1 | Host can use render predicates independently; build **ui-spec** before full demo stack |
| **Phase 7** | US4 + US3 (recommended) | Avoid inconsistent normalize vs host behavior during integration |

### Parallel Opportunities

- **T002** parallel with **T001** (different files).
- **T009** / **T010** parallel after **T006–T008** (different spec files).
- **T019** parallel with **T018** (different spec files under host).
- **T024** / **T025** parallel after **T023** (different files).
- **T028** / **T029** / **T033** parallel in polish phase.

### Parallel Example: User Story 1 (after T006–T008)

```bash
# In parallel:
# - Update builders-round-trip.spec.ts
# - Update validate-ui-specification.spec.ts
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1–2 (Setup + Foundational).  
2. Complete Phase 3 (US1): typed **@ngx-smz/ui-spec** + Vitest green.  
3. **STOP and VALIDATE**: `ng build ngx-smz-ui-spec`, `ng test ngx-smz-ui-spec`.

### Incremental Delivery

1. US1 → US2 (audit/docs) → US3 (demo) → US4 (host) → Phase 7 (render normalize) → Polish.

### Suggested MVP Scope

- **Phases 1–3 only** (through **T012**) deliver compile-time authoring safety and runtime validation in **@ngx-smz/ui-spec** without yet changing host or demo — **not** sufficient for full spec acceptance (host + demo + render still require Phases 5–7).

---

## Notes

- [P] tasks = different files or independent verification; confirm no merge conflicts on shared files.  
- Commit after each task or logical group (constitution Principle IX).  
- Total tasks: **33** (T001–T033).
