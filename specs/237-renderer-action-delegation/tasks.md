---

description: "Task list for feature 237 — declarative renderer action delegation"
---

# Tasks: Declarative renderer action delegation

**Input**: Design documents from `/specs/237-renderer-action-delegation/`  
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: Vitest unit tasks and integration updates per **FR-008** and constitution Principle V. **@ngx-smz/ui-spec** MUST NOT gain workspace library imports (Principle XIII). Typing MUST respect Principle XII.

**CI**: Update **`.github/workflows/e2e-demos.yml`** only if demo/E2E pre-builds or `paths:` filters must change (Principle XI).

**Organization**: Phases follow user story priorities from [spec.md](./spec.md). **FR-001** (no per-action implementation in the shell) is fully met after **User Story 3**; User Stories 1–2 can ship an intermediate build that still calls legacy private methods until extraction tasks complete.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no unmet dependencies)
- **[Story]**: `[US1]` … `[US4]` for user-story phases only
- Paths are absolute from repository root: `projects/...`, `demo/...`, `e2e/...`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Align implementation with design artifacts before code changes.

- [x] T001 Compare baseline behavior in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts` against `specs/237-renderer-action-delegation/contracts/shell-responsibilities.md` and list methods to extract in User Story 3.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared types and host module layout **MUST** exist before User Story 1–3 implementation.

**⚠️ CRITICAL**: No user story work should merge until types and handler folder scaffolding exist.

- [ ] T002 Add `SmzBeforeCatalogActionEvent` (or finalized public name) to `projects/ngx-smz-ui-spec-render/src/lib/types/json-render-events.types.ts` per `specs/237-renderer-action-delegation/contracts/pre-execution-cancellation.md`.
- [ ] T003 Re-export new types from `projects/ngx-smz-ui-spec-render/src/public-api.ts`.
- [ ] T004 Add `DeclarativeCatalogActionHandlerContext` and handler function signature types in `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/declarative-catalog-action-handler.types.ts`.
- [ ] T005 Add registry factory stub `createDefaultDeclarativeCatalogActionRegistry` in `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/default-declarative-catalog-action-registry.ts` (returns typed map; handlers filled in User Story 3).

**Checkpoint**: Foundational types compile; host folder exists.

---

## Phase 3: User Story 1 — Full visibility before side effects (Priority: P1) 🎯 MVP (observability)

**Goal**: Every button catalog activation emits a **pre-execution** signal with stable **action identity** and **params** before library default behavior (**FR-002**, **SC-001**).

**Independent Test**: Trigger supported catalog actions from a minimal declarative screen; assert **before** outcomes, the pre-execution channel fired with correct ordering (see [spec.md](./spec.md) User Story 1).

### Tests for User Story 1

- [ ] T006 [P] [US1] Add Vitest coverage for pre-execution emission and ordering in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.before-action.spec.ts` (or extend `projects/ngx-smz-ui-spec-host/src/lib/integration/bindings-actions.spec.ts` if more appropriate). Assert **SC-001**: for **every** name in `JSON_RENDER_CATALOG_ACTION_NAMES` exercised via the button path, pre-execution fires **before** any default handler (use a parameterized or looped test over the full catalog, not a representative subset only).

### Implementation for User Story 1

- [ ] T007 [US1] Add `beforeCatalogAction` `output()` on `UiDeclarativeRendererComponent` in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts` using `SmzBeforeCatalogActionEvent` from `@ngx-smz/ui-spec-render`.
- [ ] T008 [US1] Implement synchronous pre-execution payload builder (including `cancelDefault` no-op or forward to User Story 2) in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts`.
- [ ] T009 [US1] Call the pre-execution emitter at the start of `emitButtonCatalogAction` in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts` before any existing default behavior for that activation.

**Checkpoint**: Pre-execution observable for every button catalog action; tests green.

---

## Phase 4: User Story 2 — Optional veto; default is automatic (Priority: P1)

**Goal**: `cancelDefault()` **synchronously** blocks default handling for that activation; **no** subscription still runs defaults (**FR-003**, **SC-002**, **SC-003**, **A-001b**).

**Independent Test**: (a) No subscriber → default still runs. (b) Cancel subset → those handlers do not run.

### Tests for User Story 2

- [ ] T010 [P] [US2] Vitest: cancellation prevents default handler path in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.before-action.spec.ts`.
- [ ] T011 [P] [US2] Vitest: without pre-execution subscriber, default path still executes in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.before-action.spec.ts`.

### Implementation for User Story 2

- [ ] T012 [US2] Implement `cancelDefault()` on the pre-execution payload to set a synchronous cancellation flag in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts`.
- [ ] T013 [US2] Short-circuit `emitButtonCatalogAction` when cancelled so no default work runs for that activation in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts`.
- [ ] T014 [US2] Document subscriber sync requirement in JSDoc on `beforeCatalogAction` in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts` per `specs/237-renderer-action-delegation/research.md` R1.
- [ ] T015 [US2] Implement pre-execution **subscriber error** handling per `specs/237-renderer-action-delegation/research.md` **R6** and `specs/237-renderer-action-delegation/contracts/pre-execution-cancellation.md` (thrown errors → cancellation + structured failure such as `hostOutcome`, default handler does not run); add Vitest in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.before-action.spec.ts`.

**Checkpoint**: Cancel, no-subscriber, and R6 subscriber-error behaviors verified.

---

## Phase 5: User Story 3 — Default behavior outside the shell (Priority: P1)

**Goal**: Move per-action implementation out of `UiDeclarativeRendererComponent`; **registry** dispatch only in the shell (**FR-001**, **FR-004**, **FR-005**, **FR-007**, **SC-004**).

**Independent Test**: Shell has **no** per-action `if`/`switch` over every catalog name; handlers live under `declarative-default-actions/handlers/`.

### Tests for User Story 3

- [ ] T016 [P] [US3] Vitest: registry keys cover all `JSON_RENDER_CATALOG_ACTION_NAMES` in `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/default-declarative-catalog-action-registry.spec.ts`.

### Implementation for User Story 3

- [ ] T017 [US3] Extract submit / submitForm handling into `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/handlers/handle-submit-form.ts` and register in `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/default-declarative-catalog-action-registry.ts`.
- [ ] T018 [US3] Extract `validateForm` handling into `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/handlers/handle-validate-form.ts` and register in `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/default-declarative-catalog-action-registry.ts`.
- [ ] T019 [US3] Extract `navigate` (button path) into `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/handlers/handle-navigate.ts` and register in `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/default-declarative-catalog-action-registry.ts`.
- [ ] T020 [P] [US3] Extract `apiCall` into `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/handlers/handle-api-call.ts` and register in `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/default-declarative-catalog-action-registry.ts`.
- [ ] T021 [P] [US3] Extract `dispatch` into `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/handlers/handle-dispatch.ts` and register in `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/default-declarative-catalog-action-registry.ts`.
- [ ] T022 [P] [US3] Extract `export_data` into `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/handlers/handle-export-data.ts` and register in `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/default-declarative-catalog-action-registry.ts`.
- [ ] T023 [P] [US3] Extract `setState` into `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/handlers/handle-set-state.ts` and register in `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/default-declarative-catalog-action-registry.ts`.
- [ ] T024 [US3] Replace `emitButtonCatalogAction` implementation with generic flow: pre-execution → if not cancelled → `registry[actionName](context)` in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts` (no per-action branch list).
- [ ] T025 [US3] Remove obsolete private methods from `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts` after extraction; keep only orchestration and shared helpers if any remain justified by `specs/237-renderer-action-delegation/contracts/shell-responsibilities.md`.

**Checkpoint**: FR-001 satisfied; shell is orchestration-only; handlers isolated.

---

## Phase 6: User Story 4 — Missing handler is a defect (Priority: P2)

**Goal**: Runtime failure is **integrator-visible** when a catalog action has no registry entry (**FR-006**, **SC-005**).

**Independent Test**: Harness with intentional registry gap surfaces structured failure, not silent success.

### Tests for User Story 4

- [ ] T027 [P] [US4] Vitest missing-handler path in `projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/missing-handler.spec.ts`.

### Implementation for User Story 4

- [ ] T028 [US4] Implement defined failure emission (e.g. `hostOutcome` issue code or agreed output) when lookup returns no handler in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts` per `specs/237-renderer-action-delegation/contracts/default-handler-registry.md`.

**Checkpoint**: Missing handler never silent-completes.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Public API, changelog, consumers, CI, optional P2 link parity.

- [ ] T029 [P] Export new symbols from `projects/ngx-smz-ui-spec-host/src/public-api.ts` (`beforeCatalogAction`, handler types if public).
- [ ] T030 [P] Update root `CHANGELOG.md` for `@ngx-smz/ui-spec-host` and `@ngx-smz/ui-spec-render` user-visible changes.
- [ ] T031 [P] Update `demo/ui-spec-demo/src/app/` declarative demos to optionally subscribe to `beforeCatalogAction` where it improves observability (no breaking requirement).
- [ ] T032 [P] Refresh `projects/ngx-smz-ui-spec-host/src/lib/integration/bindings-actions.spec.ts` for new outputs or ordering if assertions broke.
- [ ] T033 Run `pnpm exec nx run ngx-smz-ui-spec-host:test` and workspace E2E for demos; fix regressions in `e2e/` or demos.
- [ ] T034 [P] Update `.github/workflows/e2e-demos.yml` only if build order or `paths:` filters must change for this feature.
- [ ] T035 [P] Optional P2: route `onLinkNodeActivate` through the same pre-execution + registry pipeline in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts` per [spec.md](./spec.md) **A-002**.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies.
- **Phase 2 (Foundational)**: Depends on Phase 1 — **blocks** all user stories.
- **Phase 3 (US1)**: Depends on Phase 2.
- **Phase 4 (US2)**: Depends on Phase 3 (pre-execution channel exists).
- **Phase 5 (US3)**: Depends on Phase 4 (cancel gating correct before moving code).
- **Phase 6 (US4)**: Depends on Phase 5 (registry is authoritative).
- **Phase 7 (Polish)**: Depends on Phases 3–6 as needed per task.

### User Story Completion Order

1. **US1** (P1) — after Foundational  
2. **US2** (P1) — after US1  
3. **US3** (P1) — after US2  
4. **US4** (P2) — after US3  

US4 can be deferred in a thin slice, but **FR-006** must be met before calling the feature “done” per spec.

### Parallel Opportunities

- **T006** can run in parallel with **T007–T009** only if tests are written against the **interface** first (TDD); otherwise run **T007–T009** then **T006**.
- **T020–T023** are parallel handler extractions once **T017–T019** establish patterns.
- **T027** and **T028** can be paired (test slightly before or alongside implementation).
- **T029–T032** parallelize after core feature complete.

### Within Each User Story

- Prefer **tests** (T006, T010–T011, T015, T016, T027) written or updated **before** or **alongside** implementation per team preference; **FR-008** requires coverage before merge.
- Registry **exhaustiveness** (**T016**) must pass after **T017–T023** populate the map.

---

## Parallel Example: User Story 3 (handler files)

```bash
# After T017–T019 land the pattern, extract remaining handlers concurrently:
projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/handlers/handle-api-call.ts
projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/handlers/handle-dispatch.ts
projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/handlers/handle-export-data.ts
projects/ngx-smz-ui-spec-host/src/lib/declarative-default-actions/handlers/handle-set-state.ts
```

---

## Implementation Strategy

### MVP First (minimum vertical slice)

1. Complete **Phase 2** (Foundational).  
2. Complete **Phase 3 (US1)** — integrators can **observe** pre-execution.  
3. Complete **Phase 4 (US2)** — integrators can **cancel**; defaults automatic if not cancelled.  
4. **STOP and VALIDATE** with Vitest + one demo manual check.

**Note**: **FR-001** is only fully satisfied after **Phase 5 (US3)**.

### Incremental Delivery

1. Setup + Foundational → types ready.  
2. US1 → observable pre-execution.  
3. US2 → cancellation semantics.  
4. US3 → handlers + registry (**FR-001** / **FR-004**).  
5. US4 → missing-handler failure.  
6. Polish → CHANGELOG, demos, E2E, optional link parity (**T035**).

### Suggested MVP Scope

- **MVP (product observability)**: Phases **1–4** (US1 + US2).  
- **MVP (architecture compliance)**: Phases **1–5** (add US3).  
- **Complete spec**: Through **Phase 6** (US4) + **Phase 7** polish.

---

## Task Summary

| Metric | Value |
|--------|-------|
| **Total tasks** | 35 (T001–T035) |
| **Setup** | 1 |
| **Foundational** | 4 |
| **US1** | 4 (1 test + 3 impl) |
| **US2** | 6 (2 test + 4 impl) |
| **US3** | 10 (1 test + 9 impl) |
| **US4** | 2 (1 test + 1 impl) |
| **Polish** | 7 |

| User story | Task IDs | Count |
|------------|----------|-------|
| US1 | T006–T009 | 4 |
| US2 | T010–T015 | 6 |
| US3 | T016–T025 | 10 |
| US4 | T027–T028 | 2 |

**Format validation**: All tasks use `- [ ]`, sequential **T###** IDs, **file paths** in descriptions, **[US#]** only on user-story phases, **[P]** only where parallelizable.

---

## Independent Test Criteria (from spec)

| Story | How to verify alone |
|-------|---------------------|
| **US1** | Pre-execution fires with stable identity + params before default outcomes; order preserved across sequential activations. |
| **US2** | No subscriber → defaults run; cancel → default does not run; subscriber throw → default does not run + structured failure (**R6**). |
| **US3** | No per-name control-flow table in shell; one handler file per action (or documented alias group); registry resolves names. |
| **US4** | Intentionally missing registry entry yields defined integrator-visible failure. |
