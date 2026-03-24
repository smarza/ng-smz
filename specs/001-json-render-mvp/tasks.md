# Tasks: @ngx-smz/json-render MVP (declarative login)

**Input**: Design documents from `F:\Repositories\Lib\ng-smz\specs\001-json-render-mvp\`  
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/json-render-public-api.md](./contracts/json-render-public-api.md), [quickstart.md](./quickstart.md)

**Tests**: Include **Vitest** unit tasks and **Playwright** E2E tasks per [spec.md](./spec.md) engineering alignment and workspace constitution.

**Organization**: Tasks are grouped by user story ([spec.md](./spec.md) User Stories 1–3) for independent increments.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no blocking dependency on incomplete sibling)
- **[Story]**: [US1], [US2], [US3] for user-story phases only

---

## Phase 1: Setup (shared infrastructure)

**Purpose**: Register the new Angular library project and workspace wiring.

- [ ] T001 Create library skeleton `projects/ngx-smz-json-render/` with `ng-package.json`, `tsconfig.lib.json`, `tsconfig.spec.json`, and `src/public-api.ts` per [plan.md](./plan.md)
- [ ] T002 Register project `ngx-smz-json-render` in `f:\Repositories\Lib\ng-smz\angular.json` with `@angular/build:ng-packagr` build targets (development + production)
- [ ] T003 [P] Add path mapping `@ngx-smz/json-render` → `dist/ngx-smz-json-render` in `f:\Repositories\Lib\ng-smz\tsconfig.json`
- [ ] T004 [P] Set `package.json` `name` to `@ngx-smz/json-render` under `projects/ngx-smz-json-render/package.json` with `peerDependencies` on `@angular/core`, `@angular/forms`, `@ngx-smz/core` (align versions with root `f:\Repositories\Lib\ng-smz\package.json`)

---

## Phase 2: Foundational (blocking prerequisites)

**Purpose**: Shared **types** and **spec validation** required before any renderer UI can be correct. **No user story work until this phase completes.**

**⚠️ CRITICAL**: User Story phases depend on validation utilities and exported types.

- [ ] T005 Add `SmzJsonRenderSpec`, `SmzNode`, `SmzNodeType` union in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\types\json-render-spec.types.ts`
- [ ] T006 [P] Add `SmzRendererActionEvent`, `SmzSubmitActionEvent`, `SmzNavigateActionEvent`, `SmzSpecificationValidationIssue` in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\types\json-render-events.types.ts`
- [ ] T007 [P] Add `validateNavigateTarget(to: string)` in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\validation\navigate-target.ts` per [contracts/json-render-public-api.md](./contracts/json-render-public-api.md) §5
- [ ] T008 Implement full `validateSpec(spec: SmzJsonRenderSpec): SmzSpecificationValidationIssue[]` in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\validation\validate-spec.ts` covering **FR-010** (root, unique ids, known types, required props, submit formId, navigate `to`)
- [ ] T009 [P] Vitest unit tests for `validateNavigateTarget` in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\validation\navigate-target.spec.ts`
- [ ] T010 [P] Vitest unit tests for `validateSpec` happy path + one error per major code in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\validation\validate-spec.spec.ts`

**Checkpoint**: Types + validators build and unit-test green — renderer implementation can start.

---

## Phase 3: User Story 1 — Developer renders login from a declarative document (Priority: P1) MVP

**Goal**: Host can render the **reference login layout** (centered card, heading, fields, actions) from a **valid** spec; **runtime spec swap** re-validates and updates UI or emits validation errors (**FR-015**).

**Independent Test**: Demos page shows the full structure from fixture JSON; changing bound spec updates labels; invalid second spec yields `specificationInvalid` and no “success” chrome.

### Tests for User Story 1

- [ ] T011 [P] [US1] Vitest component test: valid spec renders container in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\json-renderer\smz-json-renderer.component.spec.ts`
- [ ] T012 [US1] Playwright E2E: visible login structure + label swap in `f:\Repositories\Lib\ng-smz\e2e\json-render-login-layout.spec.ts` (target route added under `f:\Repositories\Lib\ng-smz\projects\demos\`)

### Implementation for User Story 1

- [ ] T013 [P] [US1] Add `SmzRenderContext` interface and factory in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\render-context\smz-render-context.ts`
- [ ] T014 [P] [US1] Add `SmzNodeRegistry` (type → render strategy) in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\registry\node-registry.ts`
- [ ] T015 [US1] Implement layout/content node templates for `smz.page`, `smz.centered-container`, `smz.stack`, `smz.card`, `smz.heading`, `smz.text` under `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\nodes\layout\`
- [ ] T016 [US1] Implement `smz.form` + field + button + link **presentational** shells (structure only; full `FormGroup` wiring may complete in US2) under `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\nodes\` using **@ngx-smz/core** patterns per [plan.md](./plan.md) — **no** PrimeNG in `public-api.ts`
- [ ] T017 [US1] Implement `SmzJsonRendererComponent` with `spec` input, `specificationInvalid` output, `ngOnChanges`/`effect` re-validation, valid vs invalid templates in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\json-renderer\smz-json-renderer.component.ts` + `.html` + `.scss`
- [ ] T018 [US1] Export public API (component + types) with JSDoc in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\public-api.ts`
- [ ] T019 [US1] Add reference login JSON fixture `f:\Repositories\Lib\ng-smz\projects\demos\src\assets\json-render\login-spec.json` (or colocated TS constant under `f:\Repositories\Lib\ng-smz\projects\demos\src\app\`)
- [ ] T020 [US1] Add demos feature route + page component that binds `[spec]` and logs `specificationInvalid` in `f:\Repositories\Lib\ng-smz\projects\demos\src\app\` (routing module / standalone routes per existing demos style)
- [ ] T021 [US1] Configure `projects/demos/tsconfig` to resolve `@ngx-smz/json-render` from `dist` and document build order in task notes (depends on `dist/ngx-smz-json-render` from `ng build`)

**Checkpoint**: US1 demo renders login chrome; invalid spec path testable via host toggle.

---

## Phase 4: User Story 2 — End user completes form; host receives outcomes (Priority: P1)

**Goal**: **Reactive Forms** with declarative validators; **`action` output** for submit/navigate; visible validation feedback; **keyboard** flow (**SC-006**).

**Independent Test**: Vitest for form values/validators; Playwright for submit payload, navigate payload, invalid submit, keyboard traversal.

### Tests for User Story 2

- [ ] T022 [P] [US2] Vitest unit tests for `buildFormGroupFromFormNode` / validator mapping in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\forms\form-factory.spec.ts`
- [ ] T023 [P] [US2] Playwright E2E submit + navigate + invalid submit in `f:\Repositories\Lib\ng-smz\e2e\json-render-actions.spec.ts`
- [ ] T024 [P] [US2] Playwright E2E keyboard-only traversal in `f:\Repositories\Lib\ng-smz\e2e\json-render-keyboard.spec.ts`

### Implementation for User Story 2

- [ ] T025 [US2] Implement `FormGroup` + `FormControl` factory from `smz.form` subtree with **required**, **email**, **minLength**, **maxLength** in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\forms\form-factory.ts`
- [ ] T026 [US2] Bind `smz.field.email` / `password` / `checkbox` to SMZ form controls (via **@ngx-smz/core** `smz-form-group` / `SmzFormBuilder` patterns) in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\nodes\fields\`
- [ ] T027 [US2] Wire `smz.button` submit and `smz.link` navigate to emit `SmzRendererActionEvent` on `SmzJsonRendererComponent` in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\json-renderer\smz-json-renderer.component.ts`
- [ ] T028 [US2] Show field-level validation feedback for invalid submit attempts per **FR-008** / spec acceptance in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\nodes\fields\` and template

**Checkpoint**: Host receives structured submit and navigate events; E2E green.

---

## Phase 5: User Story 3 — Predictable failures for bad specifications (Priority: P2)

**Goal**: Every **representative invalid** spec category produces **distinct**, **diagnosable** `specificationInvalid` issues (**SC-003**); no silent blank success.

**Independent Test**: Vitest table covers duplicate id, unknown type, missing prop, bad `formId`, bad `navigate` target; component test asserts emit + no main template.

### Tests for User Story 3

- [ ] T029 [P] [US3] Vitest table-driven `validateSpec` cases for each invalid category in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\validation\validate-spec.invalid.spec.ts`
- [ ] T030 [US3] Vitest component tests: each invalid fixture emits non-empty `specificationInvalid` and does not show success UI in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\json-renderer\smz-json-renderer.component.invalid.spec.ts`

### Implementation for User Story 3

- [ ] T031 [US3] Align validation `code` strings with contract and ensure messages include `nodeId` where possible in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\validation\validate-spec.ts`

**Checkpoint**: US3 acceptance scenarios covered by automated tests.

---

## Phase 6: Polish & cross-cutting concerns

**Purpose**: Documentation, changelog, lint, Vitest wiring, quickstart verification.

- [ ] T032 [P] Wire root Vitest config (or project `vitest.config.ts`) to include `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\**\*.spec.ts` and add `pnpm`/`npm` script in `f:\Repositories\Lib\ng-smz\package.json`
- [ ] T033 Add `@ngx-smz/json-render` initial release entry to `f:\Repositories\Lib\ng-smz\CHANGELOG.md` per [plan.md](./plan.md)
- [ ] T034 [P] Run ESLint with zero warnings on `f:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\**\*.ts` and extend `f:\Repositories\Lib\ng-smz\package.json` lint script if needed
- [ ] T035 Verify dev workflow end-to-end per [quickstart.md](./quickstart.md) (build core → json-render → serve demos) and fix gaps in `f:\Repositories\Lib\ng-smz\specs\001-json-render-mvp\quickstart.md` if scripts differ

---

## Dependencies & execution order

### Phase dependencies

| Phase | Depends on |
|-------|------------|
| Phase 1 Setup | — |
| Phase 2 Foundational | Phase 1 |
| Phase 3 US1 | Phase 2 |
| Phase 4 US2 | Phase 3 (component + nodes exist) |
| Phase 5 US3 | Phase 2 (validators); Phase 3 (component harness) |
| Phase 6 Polish | Phases 3–5 for meaningful verification |

### User story dependencies

| Story | Depends on |
|-------|------------|
| **US1** | Foundational (types + `validateSpec`) |
| **US2** | US1 shell + nodes (or merge if T016–T028 done in one pass) |
| **US3** | Foundational validators + `SmzJsonRendererComponent` |

**Note**: US2 implementation tasks **T025–T028** logically follow **T017**; keep order T001→T035 for a single developer.

### Parallel opportunities

- **T003** and **T004** after **T001** skeleton exists
- **T006**, **T007**, **T009** after **T005** started (types first)
- **T011**/**T012** after **T017**–**T020** minimum route exists
- **T022**/**T023**/**T024** can run in parallel once factories and routes exist
- **T029** parallel with **T030** after validator/component stable
- **T032**/**T034** in Polish phase

---

## Parallel example: User Story 2

```bash
# After T025 exists:
pnpm exec vitest run projects/ngx-smz-json-render/src/lib/forms/form-factory.spec.ts
pnpm exec playwright test e2e/json-render-actions.spec.ts
pnpm exec playwright test e2e/json-render-keyboard.spec.ts
```

---

## Implementation strategy

### MVP first (User Story 1)

1. Complete Phase 1–2 (Setup + Foundational).
2. Complete Phase 3 (US1) through **T021** — demos show full layout from JSON.
3. **Stop and validate** against US1 **Independent Test** in [spec.md](./spec.md).

### Incremental delivery

1. Add Phase 4 (US2) — host events + forms + E2E actions/keyboard.
2. Add Phase 5 (US3) — exhaustive invalid-spec coverage.
3. Phase 6 — release hygiene.

### Suggested MVP scope

- **Minimum shippable demo**: Phases **1**, **2**, and **3** (through **T021**), with **T011**–**T012** optional if time-boxed (manual demo still valid for layout-only spike).

---

## Task summary

| Metric | Value |
|--------|-------|
| **Total tasks** | **35** (T001–T035) |
| **Phase 1** | 4 |
| **Phase 2** | 6 |
| **Phase 3 US1** | 11 (incl. 2 tests + 8 impl) |
| **Phase 4 US2** | 7 (incl. 3 tests + 4 impl) |
| **Phase 5 US3** | 3 |
| **Phase 6 Polish** | 4 |
| **Parallel-friendly [P]** | 15 tasks |

**Format validation**: All tasks use `- [ ]`, sequential **T###** IDs, file paths in descriptions, **[Story]** labels on Phases 3–5 only, **[P]** only where parallelizable.
