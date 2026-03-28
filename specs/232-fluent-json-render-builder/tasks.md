---
description: "Task list for fluent JsonRender element builder readability"
---

# Tasks: Fluent JsonRender element builder readability

**Input**: Design documents from `F:\Repositories\Lib\ng-smz\specs\232-fluent-json-render-builder\`
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/json-render-element-builder-public-api.md](./contracts/json-render-element-builder-public-api.md), [quickstart.md](./quickstart.md)

**Tests**: Update existing **Vitest** `builders-round-trip.spec.ts` when renaming public methods (constitution Principle V). No new Playwright scenarios required unless demo routing breaks.

**CI**: Review **`.github/workflows/e2e-demos.yml`** only if `paths:` or pre-build steps omit `projects/ngx-smz-ui-spec` for this change (constitution Principle XI).

**Organization**: Tasks follow user stories **US1** (P1), **US2** (P2), **US3** (P3) from [spec.md](./spec.md).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable (different files, no ordering dependency within the same phase)
- **[Story]**: `US1` / `US2` / `US3` for user-story phases only
- Paths are absolute or repo-root–relative as indicated

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Baseline before edits.

- [x] T001 Run `pnpm exec nx run ngx-smz-ui-spec:test` from `F:\Repositories\Lib\ng-smz` and confirm the suite passes (baseline for **SC-001**). *(Used `pnpm run test:ui-spec` — `pnpm exec nx` not available in this environment.)*

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Inventory and export expectations before renaming public API.

**⚠️ CRITICAL**: Complete before User Story phases that change call sites.

- [x] T002 Search `projects/ngx-smz-ui-spec/` and `demo/ui-spec-demo/` TypeScript for `setProps`, `appendChild`, `setVisible`, `setRepeat`, `setWatch`, `setOn`, `materializeSubtreeInto`, `materializeFlat` and note files to touch (excludes feature `specs/` docs).
- [x] T003 Confirm `projects/ngx-smz-ui-spec/src/public-api.ts` exports `JsonRenderElementBuilder` and `createElement` per `contracts/json-render-element-builder-public-api.md`.

**Checkpoint**: Baseline green; file list and export expectations known.

---

## Phase 3: User Story 1 - Readable fluent API for screen composition (Priority: P1) 🎯 MVP

**Goal**: Shorter public methods on `JsonRenderElementBuilder` and `writeInto` for subtree emission; no `JsonRender` token in method names; behavior and emitted documents equivalent (**FR-001**, **FR-002**).

**Independent Test**: `nx run ngx-smz-ui-spec:test` passes; API review shows `withProps`, `withChild`, `withVisible`, `withRepeat`, `withWatch`, `withOn`, `writeInto`, `Build()`, `createElement` per [research.md](./research.md).

### Implementation for User Story 1

- [x] T004 [US1] Refactor `JsonRenderElementBuilder` in `projects/ngx-smz-ui-spec/src/lib/builders/json-render-element-builder.ts`: rename `setProps`→`props`, `appendChild`→`child`, `setVisible`→`visible`, `setRepeat`→`repeat`, `setWatch`→`watch`, `setOn`→`on`, `materializeSubtreeInto`→`writeInto`; make former `materializeFlat` non-public (private helper) per contract.
- [x] T005 [US1] Update `projects/ngx-smz-ui-spec/src/lib/builders/ui-specification-document-builder.ts` to call `rootBuilder.writeInto(elements)` instead of `materializeSubtreeInto`.
- [x] T006 [US1] Update `projects/ngx-smz-ui-spec/src/lib/builders/builders-round-trip.spec.ts` to use the new method names and assert the same document shape as before.
- [x] T007 [US1] Refresh JSDoc and `@link` text in `projects/ngx-smz-ui-spec/src/lib/builders/json-render-element-builder.ts` and `ui-specification-document-builder.ts` so they reference `writeInto` and no removed public symbols (**FR-005** for code comments).

**Checkpoint**: Library builds and tests pass with new API; **US2**/**US3** can proceed.

---

## Phase 4: User Story 2 - Consumers and demos stay aligned (Priority: P2)

**Goal**: All in-repo builder usages updated; demo still runs (**FR-003**, **SC-002**).

**Independent Test**: No remaining old public method names on `JsonRenderElementBuilder` under `projects/` / `demo/` (excluding unrelated DOM `appendChild` in `ngx-smz-ui`); `nx run ui-spec-demo:build` succeeds.

### Implementation for User Story 2

- [x] T008 [US2] Migrate `demo/ui-spec-demo/src/app/pages/demos/ui-spec-ui-render/build-login-reference-specification.ts` to `props`, `child`, and other new methods per contract.
- [x] T009 [P] [US2] Fix any remaining references to old `JsonRenderElementBuilder` method names in `projects/ngx-smz-ui-spec/**/*.ts` or `demo/**/*.ts` (repeat search from T002); do not change unrelated `appendChild` on DOM nodes in `projects/ngx-smz-ui`.

**Checkpoint**: Demo and library sources consistent with new API.

---

## Phase 5: User Story 3 - Authoring guidance matches the new API (Priority: P3)

**Goal**: Skills and prompts list the same method names as the library (**FR-004**, **SC-003**).

**Independent Test**: Spot-check skill text against `json-render-element-builder.ts` public methods; no stale `setProps` / `appendChild` / `materializeSubtreeInto` in guidance.

### Implementation for User Story 3

- [x] T010 [P] [US3] Update `.cursor/skills/builder-code/SKILL.md` workflow and API bullets to new method names (`withProps`, `withChild`, `writeInto`, `createElement`, etc.).
- [x] T011 [P] [US3] Update `projects/ngx-smz-ui-spec/docs/references/skills/builder-code/SKILL.md` to match the same naming as the library.
- [x] T012 [P] [US3] Update `projects/ngx-smz-ui-spec/docs/references/skills/_shared/protocol-rules.md` if it references old fluent method names on `JsonRenderElementBuilder`.
- [x] T013 [US3] Search `F:\Repositories\Lib\ng-smz\.github\` (including `copilot-instructions.md` and prompts) for obsolete builder method strings; update files that prescribe `setProps` / `appendChild` / `materializeSubtreeInto` or record “no changes needed” in PR notes if none found.

**Checkpoint**: Guidance aligned with **US1** API.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Package docs, changelog, quality gates, CI parity.

- [x] T014 Update `projects/ngx-smz-ui-spec/README.md` fluent builder section to describe `withProps`, `withChild`, `withVisible`, `withRepeat`, `withWatch`, `withOn`, `writeInto`, `Build()`, `createElement`.
- [x] T015 Add a **@ngx-smz/ui-spec** entry to `CHANGELOG.md` at `F:\Repositories\Lib\ng-smz\CHANGELOG.md` with a concise old→new method table (breaking change) per **FR-005**.
- [x] T016 Run `pnpm exec nx run ngx-smz-ui-spec:lint`, `pnpm exec nx run ngx-smz-ui-spec:test`, and `pnpm exec nx run ui-spec-demo:build` from `F:\Repositories\Lib\ng-smz` (align with [quickstart.md](./quickstart.md)). *(Used `pnpm run lint:ui-spec`, `pnpm run test:ui-spec`, `pnpm exec ng build ngx-smz-ui-spec` then `pnpm exec ng build ui-spec-demo`.)*
- [x] T017 Review `F:\Repositories\Lib\ng-smz\.github\workflows\e2e-demos.yml` for `projects/ngx-smz-ui-spec/**` in `paths:` and library pre-build steps; edit only if builder changes would not trigger or pre-build the library before E2E.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies.
- **Phase 2 (Foundational)**: Depends on Phase 1; **blocks** Phases 3–5 until T002–T003 complete.
- **Phase 3 (US1)**: Depends on Phase 2; delivers the new public API.
- **Phase 4 (US2)**: Depends on Phase 3 (call sites must match new names).
- **Phase 5 (US3)**: Depends on Phase 3 (skills must describe final names); may run in parallel with Phase 4 after Phase 3 if staffed (different files).
- **Phase 6 (Polish)**: Depends on Phases 3–5 for the scope you merge.

### User Story Dependencies

- **US1**: After Foundational; no dependency on US2/US3.
- **US2**: After US1.
- **US3**: After US1; logically after or parallel to US2 (documentation only).

### Parallel Opportunities

- **T009** [P] and **Phase 5** skill tasks **T010–T012** [P]: different files; run in parallel once US1 is done (ensure US2 file list coordinated to avoid merge conflicts with `T008`).
- **T010** and **T011**: parallel skill file updates.

### Parallel Example: After US1

```bash
# Different files — can split across contributors:
# US2 demo file
demo/ui-spec-demo/src/app/pages/demos/ui-spec-ui-render/build-login-reference-specification.ts

# US3 skills (parallel)
.cursor/skills/builder-code/SKILL.md
projects/ngx-smz-ui-spec/docs/references/skills/builder-code/SKILL.md
```

---

## Implementation Strategy

### MVP First (User Story 1 only)

1. Complete Phase 1–2 (T001–T003).
2. Complete Phase 3 / US1 (T004–T007).
3. **STOP and VALIDATE**: `nx run ngx-smz-ui-spec:lint` + `nx run ngx-smz-ui-spec:test`.

### Incremental Delivery

1. **US1** → library consumers can adopt new names (breaking release notes still needed before publish).
2. **US2** → demo and repo call sites clean (**SC-001**, **SC-002**).
3. **US3** → agents and docs match (**SC-003**).
4. **Polish** → README + CHANGELOG + full gates (**FR-005**).

### Suggested MVP Scope

- **Minimum**: Phases 1–3 (T001–T007) plus **T014–T015** if shipping a release; demos would still use old names until **US2** — for a single merge, include through **Phase 4** at minimum.

---

## Notes

- Rename map is authoritative in `contracts/json-render-element-builder-public-api.md`.
- `UiSpecificationDocumentBuilder` `setVersion` / `setRoot` / `setState` are **out of scope** for this task list unless a follow-up spec expands scope.
- Class name `JsonRenderElementBuilder` remains; factory is `createElement` (see **contracts**).
