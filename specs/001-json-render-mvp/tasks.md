# Tasks: @ngx-smz/ui-spec-render MVP (declarative login)

**Input**: Design documents from `F:\Repositories\Lib\ng-smz\specs\001-json-render-mvp\`  
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/json-render-public-api.md](./contracts/json-render-public-api.md), [quickstart.md](./quickstart.md)

**Tests**: Include **Vitest** unit tasks and **Playwright** E2E tasks per [spec.md](./spec.md) engineering alignment and workspace constitution.

**Organization**: Tasks are grouped by user story ([spec.md](./spec.md) User Stories 1–3) for independent increments.

**Execution order (US1)**: Complete **implementation** tasks **T012–T022** before **tests** **T023–T024** (tests depend on the component and demos route).  
**Execution order (US2)**: Complete **T025–T026** before **T027–T029**.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no blocking dependency on incomplete sibling)
- **[Story]**: [US1], [US2], [US3] for user-story phases only

---

## Phase 1: Setup (shared infrastructure)

**Purpose**: Register the new Angular library project and workspace wiring.

- [X] T001 Create library skeleton `projects/ngx-smz-ui-spec-render/` with `ng-package.json`, `tsconfig.lib.json`, `tsconfig.spec.json`, and `src/public-api.ts` per [plan.md](./plan.md)
- [X] T002 Register project `ngx-smz-ui-spec-render` in `f:\Repositories\Lib\ng-smz\angular.json` with `@angular/build:ng-packagr` build targets (development + production)
- [X] T003 [P] Add path mapping `@ngx-smz/ui-spec-render` → `dist/ngx-smz-ui-spec-render` in `f:\Repositories\Lib\ng-smz\tsconfig.json`
- [X] T004 [P] Set `package.json` `name` to `@ngx-smz/ui-spec-render` under `projects/ngx-smz-ui-spec-render/package.json` with `peerDependencies` on `@angular/core`, `@angular/forms`, `@ngx-smz/core` (align versions with root `f:\Repositories\Lib\ng-smz\package.json`)
- [X] T005 Add **minimal Vitest bootstrap** before any `*.spec.ts` runs: `vitest.config.ts` (repo root or `projects/ngx-smz-ui-spec-render/`), install **vitest** + **@angular/build** test integration as needed, and add an npm/pnpm script (e.g. `test:json-render`) in `f:\Repositories\Lib\ng-smz\package.json` targeting `projects/ngx-smz-ui-spec-render/src/**/*.spec.ts`

---

## Phase 2: Foundational (blocking prerequisites)

**Purpose**: Shared **types** and **spec validation** required before any renderer UI can be correct. **No user story work until this phase completes.**

**⚠️ CRITICAL**: User Story phases depend on validation utilities and exported types. **T006–T011** require **T005** (Vitest runnable). **T039** (incremental ESLint) runs after **T011** and before Phase 3.

- [X] T006 Add `SmzJsonRenderSpec`, `SmzNode`, `SmzNodeType` union in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\types\json-render-spec.types.ts`
- [X] T007 [P] Add `SmzRendererActionEvent`, `SmzSubmitActionEvent`, `SmzNavigateActionEvent`, `SmzSpecificationValidationIssue` in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\types\json-render-events.types.ts`
- [X] T008 [P] Add `validateNavigateTarget(to: string)` in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\validation\navigate-target.ts` per [contracts/json-render-public-api.md](./contracts/json-render-public-api.md) §5
- [X] T009 Implement full `validateSpec(spec: unknown): SmzSpecificationValidationIssue[]` in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\validation\validate-spec.ts` covering **FR-010** (root, unique ids, known types, required props, submit formId, navigate `to`)
- [X] T010 [P] Vitest unit tests for `validateNavigateTarget` in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\validation\navigate-target.spec.ts`
- [X] T011 [P] Vitest unit tests for `validateSpec` happy path + one error per major code in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\validation\validate-spec.spec.ts`
- [X] T039 [P] Run ESLint with zero warnings on `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\**\*.ts` (scope: files added in **T006–T011**); fix issues before Phase 3

**Checkpoint**: Types + validators build and unit-test green — renderer implementation can start.

---

## Phase 3: User Story 1 — Developer renders login from a declarative document (Priority: P1) MVP

**Goal**: Host can render the **reference login layout** with **interactive** fields (**Reactive Forms** + declarative validators per **FR-005**) from a **valid** spec; **runtime spec swap** re-validates and updates UI or emits validation errors (**FR-015**). *Host `action` emissions for submit/navigate are completed in **User Story 2**.*

**Independent Test**: Demos page shows full structure **with working inputs** from fixture JSON; changing bound spec updates labels; invalid second spec yields `specificationInvalid` and no “success” chrome.

**Optional (recommended)**: After **T019**, run ESLint with zero warnings on `projects/ngx-smz-ui-spec-render/src/**/*.ts` touched in **T012–T019** before starting **T023–T024**.

### Implementation for User Story 1

- [X] T012 [P] [US1] Add `SmzRenderContext` interface and factory in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\render-context\smz-render-context.ts`
- [X] T013 [P] [US1] Add `SmzNodeRegistry` (type → render strategy) in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\registry\node-registry.ts`
- [X] T014 [US1] Implement layout/content node templates for `smz.page`, `smz.centered-container`, `smz.stack`, `smz.card`, `smz.heading`, `smz.text` under `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\nodes\layout\`
- [X] T015 [US1] Implement `FormGroup` + `FormControl` factory from `smz.form` subtree with **required**, **email**, **minLength**, **maxLength** in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\forms\form-factory.ts`; for **`smz.field.checkbox`** (remember-me), apply optional **`defaultValue`** (`boolean`) from the field props per [data-model.md](./data-model.md) (**FR-006**)
- [X] T016 [US1] Bind `smz.field.email` / `password` / `checkbox` to SMZ form controls (via **@ngx-smz/core** `smz-form-group` / `SmzFormBuilder` patterns) in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\nodes\fields\`
- [X] T017 [US1] Implement `smz.form` container + `smz.button` / `smz.link` node hosts (wire **clicks** to internal handlers that will emit **`action`** in **US2**) in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\nodes\` — **no** PrimeNG in `public-api.ts` (**FR-004**)
- [X] T018 [US1] Implement `SmzJsonRendererComponent` with `spec` input, `specificationInvalid` output, `ngOnChanges`/`effect` re-validation, valid vs invalid templates in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\json-renderer\smz-json-renderer.component.ts` + `.html` + `.scss`
- [X] T019 [US1] Export public API (component + types) with JSDoc in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\public-api.ts`
- [X] T020 [US1] Add reference login JSON fixture `f:\Repositories\Lib\ng-smz\projects\demos\src\assets\json-render\login-spec.json` (or colocated TS constant under `f:\Repositories\Lib\ng-smz\projects\demos\src\app\`) including **remember-me** `smz.field.checkbox` with a **declarative `defaultValue`** (e.g. `true` in one variant) to prove **FR-006**
- [X] T021 [US1] Add demos feature route + page component that binds `[spec]` and logs `specificationInvalid` in `f:\Repositories\Lib\ng-smz\projects\demos\src\app\` (routing module / standalone routes per existing demos style)
- [X] T022 [US1] Configure `projects/demos/tsconfig` to resolve `@ngx-smz/ui-spec-render` from `dist` and document build order in task notes (depends on `dist/ngx-smz-ui-spec-render` from `ng build`); **note**: `projects/demos/tsconfig.app.json` extends `tsconfig.json` which already maps `@ngx-smz/ui-spec-render` → `dist/ngx-smz-ui-spec-render`; build order: `ng build ngx-smz-ui --configuration development` then `ng build ngx-smz-ui-spec-render --configuration development` before `ng build demos` / `npm run start:demos`.

### Tests for User Story 1

- [X] T023 [P] [US1] Vitest component test: valid spec renders container **and** bound fields in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\json-renderer\smz-json-renderer.component.spec.ts`
- [X] T024 [US1] Playwright E2E: visible login structure + label swap in `f:\Repositories\Lib\ng-smz\e2e\json-render-login-layout.spec.ts` (target route under `f:\Repositories\Lib\ng-smz\projects\demos\`)

**Checkpoint**: US1 demo renders **interactive** login chrome; invalid spec path testable via host toggle.

---

## Phase 4: User Story 2 — Host receives structured action outcomes (Priority: P1)

**Goal**: Emit **`action`** (`submit`, `navigate`) to host; visible validation feedback on submit; **keyboard** flow (**SC-006**); assert **SC-004** (single outcome per interaction, happy path).

**Independent Test**: Host receives submit/navigate payloads; Playwright covers actions, invalid submit, keyboard; **no duplicate** `action` emissions per click ( **SC-004** ).

**Execution order**: Complete **T025–T026** before **T027–T029**.

### Implementation for User Story 2

- [X] T025 [US2] Wire `smz.button` submit and `smz.link` navigate to emit `SmzRendererActionEvent` on `SmzJsonRendererComponent` in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\json-renderer\smz-json-renderer.component.ts`; for **submit**, set `valid`, **`dirty`**, and **`touched`** on `SmzSubmitActionEvent` from the target `FormGroup` (or documented equivalent) per [contracts/json-render-public-api.md](./contracts/json-render-public-api.md) §3 (**FR-008**)
- [X] T026 [US2] Show field-level validation feedback for invalid submit attempts per **FR-008** / spec acceptance in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\nodes\fields\` and template

### Tests for User Story 2

- [X] T027 [P] [US2] Vitest unit tests for validator edge cases / `getRawValue` mapping in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\forms\form-factory.spec.ts`; assert **`dirty`**, **`touched`**, and **`valid`** on submit payloads match `FormGroup` state for representative paths (pristine vs dirty, untouched vs touched)
- [X] T028 [P] [US2] Playwright E2E submit + navigate + invalid submit + **assert exactly one `action` payload per submit/link click** ( **SC-004** ) in `f:\Repositories\Lib\ng-smz\e2e\json-render-actions.spec.ts`
- [X] T029 [P] [US2] Playwright E2E keyboard-only traversal in `f:\Repositories\Lib\ng-smz\e2e\json-render-keyboard.spec.ts`

**Checkpoint**: Host receives structured submit and navigate events; E2E green including **SC-004** checks.

---

## Phase 5: User Story 3 — Predictable failures for bad specifications (Priority: P2)

**Goal**: Every **representative invalid** spec category produces **distinct**, **diagnosable** `specificationInvalid` issues (**SC-003**); no silent blank success.

**Independent Test**: Vitest table covers duplicate id, unknown type, missing prop, bad `formId`, bad `navigate` target; component test asserts emit + no main template.

**Execution order**: Complete **T030** before **T031–T032** (stable error codes for assertions).

### Implementation for User Story 3

- [X] T030 [US3] Align validation `code` strings with contract and ensure messages include `nodeId` where possible in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\validation\validate-spec.ts`

### Tests for User Story 3

- [X] T031 [P] [US3] Vitest table-driven `validateSpec` cases for each invalid category in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\validation\validate-spec.invalid.spec.ts`
- [X] T032 [US3] Vitest component tests: each invalid fixture emits non-empty `specificationInvalid` and does not show success UI in `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\lib\json-renderer\smz-json-renderer.component.invalid.spec.ts`

**Checkpoint**: US3 acceptance scenarios covered by automated tests.

---

## Phase 6: Polish & cross-cutting concerns

**Purpose**: Documentation, changelog, lint, optional Vitest hardening, manual success-criteria checks, quickstart verification.

- [X] T033 [P] Optional: extend Vitest (coverage thresholds, CI script) for `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\**\*.spec.ts` in `f:\Repositories\Lib\ng-smz\vitest.config.ts` and `f:\Repositories\Lib\ng-smz\package.json` if not already satisfied by **T005**
- [X] T034 Add `@ngx-smz/ui-spec-render` initial release entry to `f:\Repositories\Lib\ng-smz\CHANGELOG.md` per [plan.md](./plan.md)
- [X] T035 [P] Final full-scope ESLint with zero warnings on `f:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec-render\src\**\*.ts` (and any other touched integration paths per team scope) and extend `f:\Repositories\Lib\ng-smz\package.json` lint script if needed — complements incremental **T039** and optional post-**T019** lint
- [X] T036 Record **manual / out-of-band** verification for **SC-002** (usability or structured walkthrough: ≥90% first-attempt success) using a short checklist in `f:\Repositories\Lib\ng-smz\specs\001-json-render-mvp\` or team wiki — **not** automated CI
- [X] T037 Record **stakeholder sign-off** for **SC-005** (MVP does not claim **FR-013** out-of-scope items) — **not** automated CI
- [X] T038 Verify dev workflow end-to-end per [quickstart.md](./quickstart.md) (build core → json-render → serve demos) and fix gaps in `f:\Repositories\Lib\ng-smz\specs\001-json-render-mvp\quickstart.md` if scripts differ

---

## Dependencies & execution order

### Phase dependencies

| Phase | Depends on |
|-------|------------|
| Phase 1 Setup | — |
| Phase 2 Foundational | Phase 1 (including **T005** Vitest before **T010–T011**); **T039** incremental ESLint after **T011** |
| Phase 3 US1 | Phase 2 |
| Phase 4 US2 | Phase 3 (**T025–T026** need **T017** + **T018**) |
| Phase 5 US3 | Phase 2 (validators); Phase 3 (component harness) |
| Phase 6 Polish | Phases 3–5 for meaningful verification |

### User story dependencies

| Story | Depends on |
|-------|------------|
| **US1** | Foundational (types + `validateSpec`); **includes interactive fields (option B)** |
| **US2** | US1 (forms + component + node hosts) |
| **US3** | Foundational validators + `SmzJsonRendererComponent` |

**Linear order**: **T001→T011** → **T039** → **T012→T038** for a single developer; **T023–T024** after **T012–T022**.

### Parallel opportunities

- **T003** and **T004** after **T001**
- **T007**, **T008**, **T010** after **T006** started
- **T039** after **T011** (Phase 2 ESLint checkpoint)
- **T023** parallel with **T024** after **T022**
- **T027**–**T029** parallel with each other after **T025–T026** (US2 implementation) complete
- **T031** parallel with **T032** after **T030** (validation codes) completes
- **T033**/**T035** in Polish phase

---

## Parallel example: User Story 2

```bash
# After T025–T026:
pnpm exec vitest run projects/ngx-smz-ui-spec-render/src/lib/forms/form-factory.spec.ts
pnpm exec playwright test e2e/json-render-actions.spec.ts
pnpm exec playwright test e2e/json-render-keyboard.spec.ts
```

---

## Implementation strategy

### MVP first (User Story 1)

1. Complete Phase 1–2 (Setup + Foundational, including **T005** Vitest and **T039** incremental ESLint after **T011**).
2. Complete Phase 3 (US1) through **T022** — demos show **interactive** login from JSON; then **T023–T024**.
3. **Stop and validate** against US1 **Independent Test** in [spec.md](./spec.md).

### Incremental delivery

1. Add Phase 4 (US2) — **`action` output**, validation feedback, E2E actions/keyboard + **SC-004**.
2. Add Phase 5 (US3) — exhaustive invalid-spec coverage.
3. Phase 6 — release hygiene, **SC-002** / **SC-005** manual records, quickstart.

### Suggested MVP scope

- **Minimum shippable demo**: Phases **1**, **2**, and **3** through **T022** (interactive login UI); run **T023–T024** to lock US1. Phases **4–6** complete the spec.

---

## Task summary

| Metric | Value |
|--------|--------|
| **Total tasks** | **39** (**T001–T011**, **T039**, **T012–T038**) |
| **Phase 1** | 5 (includes **T005** Vitest bootstrap) |
| **Phase 2** | 7 (includes **T039** incremental ESLint after **T011**) |
| **Phase 3 US1** | 13 (incl. 2 tests + 11 impl; **interactive fields**, option B) |
| **Phase 4 US2** | 5 (incl. 3 tests + 2 impl) |
| **Phase 5 US3** | 3 (incl. 2 tests + 1 impl) |
| **Phase 6 Polish** | 6 (incl. **T036**–**T037** manual SC-002 / SC-005) |
| **Parallel-friendly [P]** | 17 tasks (includes **T039**) |

**Format validation**: All tasks use `- [ ]`, **T###** IDs (note **T039** is an incremental ESLint checkpoint **after T011** and **before T012**), file paths in descriptions, **[Story]** labels on Phases 3–5 only, **[P]** only where parallelizable.
