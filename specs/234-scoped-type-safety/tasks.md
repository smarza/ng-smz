---
description: "Task list for 234-scoped-type-safety — scoped static typing hardening"
---

# Tasks: Scoped static typing hardening (234-scoped-type-safety)

**Input**: Design documents from `/specs/234-scoped-type-safety/`  
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/static-typing-scope.md](./contracts/static-typing-scope.md), [quickstart.md](./quickstart.md)

**Tests**: Run existing **Vitest** suites via `ng test` for each touched library (`npm run test:ui-spec`, `test:ui-spec-render`, `test:ui-spec-host`) after substantive edits. **Playwright** only if demo routing or E2E prerequisites change (not expected for typing-only work). Typing refactors MUST respect `.specify/memory/constitution.md` Principle XII.

**CI**: Update **`.github/workflows/e2e-demos.yml`** only if pre-build steps or `paths:` filters must change (see T021).

**Organization**: Tasks are grouped by user story (US1–US4) per [spec.md](./spec.md); setup and foundational phases run first.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no blocking dependency)
- **[Story]**: [US1]–[US4] for user-story phases only
- Paths are relative to repository root `F:\Repositories\Lib\ng-smz\`

## Phase 1: Setup (baseline and inventory)

**Purpose**: Capture baseline metrics and confirm build context before edits.

- [X] T001 [P] Record counts of `as unknown`, `as any`, and `as unknown as` under `demo/`, `projects/ngx-smz-ui-spec/`, `projects/ngx-smz-ui-spec-host/`, `projects/ngx-smz-ui-spec-render/` and append a dated **Baseline (pre-fix)** subsection to `specs/234-scoped-type-safety/research.md`
- [X] T002 [P] Confirm `angular.json` project names and dependency order for `ngx-smz-ui-spec-render`, `ngx-smz-ui-spec`, `ngx-smz-ui-spec-host`, and `ui-spec-demo` against `specs/234-scoped-type-safety/quickstart.md`

---

## Phase 2: Foundational (blocking)

**Purpose**: Clean build baseline and identify public types used for `satisfies` on reference specs.

**⚠️ CRITICAL**: Complete before implementation phases that change shared types or demo imports.

- [X] T003 Identify the correct exported document type for flat json-render specs (e.g. `JsonRenderSpecificationDocument` from `projects/ngx-smz-ui-spec/src/public-api.ts`) and any helper types needed for `satisfies` in `demo/ui-spec-demo/src/app/pages/demos/ui-spec-ui-render/build-login-reference-specification.ts`
- [X] T004 Run ordered production builds per `quickstart.md`: `npx ng build ngx-smz-ui-spec-render --configuration development`, then `npx ng build ngx-smz-ui-spec --configuration development`, then `npx ng build ngx-smz-ui-spec-host --configuration development`, and record success (zero errors)

**Checkpoint**: Baseline documented; libraries build cleanly.

---

## Phase 3: User Story 1 — Build catches invalid specification shapes (Priority: P1) 🎯 MVP

**Goal**: Reference and test object literals use honest contracts so invalid element `type` tokens fail at compile time ([spec.md](./spec.md) US1, **SC-002**).

**Independent test**: Introducing an invalid protocol element kind in a typed reference literal fails `ng build` for `ui-spec-demo` or `ngx-smz-ui-spec`; valid literals still build.

### Implementation for User Story 1

- [X] T005 [US1] Replace `return built as unknown` with a typed return using **`satisfies JsonRenderSpecificationDocument`** (or the correct exported document type) in `demo/ui-spec-demo/src/app/pages/demos/ui-spec-ui-render/build-login-reference-specification.ts` for both exports that currently cast to `unknown`
- [X] T006 [US1] Align `visible` typing in `projects/ngx-smz-ui-spec/src/lib/types/json-render-element.types.ts` and `projects/ngx-smz-ui-spec/src/lib/builders/json-render-element-builder.ts` (`withVisible`) with protocol/expression rules; if a narrower type is not yet feasible, add a concise comment referencing [contracts/static-typing-scope.md](./contracts/static-typing-scope.md) and spec edge cases
- [X] T007 [US1] Tighten explicit `: unknown` fixtures in `projects/ngx-smz-ui-spec/src/lib/validation/validate-ui-specification.us1.spec.ts` and `projects/ngx-smz-ui-spec/src/lib/builders/builders-round-trip.spec.ts` using `satisfies` or typed constants where shapes are known (keep `validateUiSpecification(spec: unknown)` entry points unchanged)
- [X] T008 [US1] Verify `npm run lint:ui-spec-demo` and `npx ng build ui-spec-demo --configuration development` succeed after T005–T007

**Checkpoint**: US1 independently verifiable via demo + ui-spec lint/build.

---

## Phase 4: User Story 2 — Boundaries stay honest (Priority: P1)

**Goal**: Remove double assertions and fake typing at boundaries; keep `unknown` only until narrowed ([spec.md](./spec.md) US2, [contracts/static-typing-scope.md](./contracts/static-typing-scope.md)).

**Independent test**: `normalizeJsonRenderTreeInput` and host clone paths do not use `as unknown as` to force types; JSON parse flows narrow explicitly.

### Implementation for User Story 2

- [X] T009 [US2] Remove `input as unknown as JsonRenderTreeSpec` in `projects/ngx-smz-ui-spec-render/src/lib/import/normalize-json-render-tree-input.ts` by restructuring branches, private typed helpers, or predicates so `JsonRenderTreeSpec` is assigned only when shape is proven
- [X] T010 [US2] Remove `node as unknown as JsonRenderTreeNode` in `projects/ngx-smz-ui-spec-render/src/lib/validation/validate-spec.ts` using a type predicate or refined pipeline typing after structural validation
- [X] T011 [US2] Refactor unsafe casts in `projects/ngx-smz-ui-spec-render/src/lib/validation/validate-spec.spec.ts` per [research.md](./research.md) Decision 4 (fixtures via `satisfies`, `@ts-expect-error` for negative cases where appropriate)
- [X] T012 [US2] Replace `JSON.parse(...) as unknown` pattern in `projects/ngx-smz-ui-spec-host/src/lib/specification-input/ui-render-specification-input.ts` with parse-to-`unknown` plus explicit narrowing aligned with `@ngx-smz/ui-spec` validation or a dedicated guard
- [X] T013 [US2] Update `projects/ngx-smz-ui-spec-host/src/lib/ui-render-input.us1.spec.ts` to mirror the production narrowing pattern from T012 (no silent `as unknown` to pretend trust)
- [X] T014 [US2] Run `npm run test:ui-spec-render`, `npm run test:ui-spec-host`, `npm run lint:ui-spec-render`, and `npm run lint:ui-spec-host` with zero failures and zero ESLint warnings on touched scope

**Checkpoint**: US2 verified by tests + lint; render and host packages free of targeted bypass patterns in production code.

---

## Phase 5: User Story 3 — Reviewable, documented fixes (Priority: P2)

**Goal**: Rationale for each cluster is findable for reviewers ([spec.md](./spec.md) US3, **FR-011**).

**Independent test**: A reviewer can open one doc and see old → new → final/interim per cluster.

### Documentation for User Story 3

- [X] T015 [US3] Add `specs/234-scoped-type-safety/migration-notes.md` listing each change cluster (file groups): prior pattern, replacement, safety rationale, **final** vs **interim**, and pointer to Complexity Tracking if applicable
- [X] T016 [US3] If any interim assert remains, populate the Complexity Tracking table in `specs/234-scoped-type-safety/plan.md` with violation, justification, and follow-up issue reference

**Checkpoint**: US3 satisfied when migration notes exist and plan tracking matches code reality.

---

## Phase 6: User Story 4 — Scoped analysis only (Priority: P2)

**Goal**: No churn outside the four agreed roots ([spec.md](./spec.md) US4, **SC-005**).

**Independent test**: Changed files under `demo/`, `projects/ngx-smz-ui-spec/`, `projects/ngx-smz-ui-spec-host/`, `projects/ngx-smz-ui-spec-render/`, and `specs/234-scoped-type-safety/` only (plus root `CHANGELOG.md` if required).

- [X] T017 [US4] Verify the working tree / PR diff respects scope in US4; document confirmation in `specs/234-scoped-type-safety/migration-notes.md` (Scope verification section) or PR description template

**Checkpoint**: US4 explicitly signed off in docs.

---

## Phase 7: Polish & cross-cutting concerns

**Purpose**: Final verification, changelog, optional CI.

- [X] T018 [P] Re-run repository grep for `as unknown as`, ` as any`, and review remaining `: unknown` in the four code roots; append **Final (post-fix)** counts to `specs/234-scoped-type-safety/research.md`
- [X] T019 Run `npm run lint:ui-spec`, `npm run lint:ui-spec-demo`, `npm run lint:ui-spec-render`, `npm run lint:ui-spec-host` on the final branch; fix any warnings in touched files
- [X] T020 Update root `CHANGELOG.md` if any **user-visible** public API or documented behavior in **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, or **@ngx-smz/ui-spec-host** changed (constitution Principle VIII); skip with note in migration-notes if internal-only typing
- [X] T021 Update `.github/workflows/e2e-demos.yml` **only if** pre-build order, build commands, or `paths:` filters must change for this feature; otherwise add a one-line “no CI change” note to `specs/234-scoped-type-safety/migration-notes.md`

---

## Dependencies & execution order

### Phase dependencies

- **Phase 1 (Setup)**: No dependencies—start immediately.
- **Phase 2 (Foundational)**: Depends on Phase 1—**blocks** all user stories.
- **Phase 3 (US1)**: Depends on Phase 2—can proceed before US2 if desired (focused MVP).
- **Phase 4 (US2)**: Depends on Phase 2—may follow US1 in parallel after foundational if staffed (touch different primary files).
- **Phase 5–6 (US3–US4)**: Depend on completion of code tasks they document (typically after US1–US2).
- **Phase 7 (Polish)**: Depends on US1–US4 code/docs complete.

### User story dependencies

- **US1**: After Foundational—no dependency on US2.
- **US2**: After Foundational—no strict dependency on US1 (different files), but building demo after both reduces integration risk.
- **US3**: After substantive code tasks (US1–US2) or in parallel with final edits.
- **US4**: At end of feature or with each PR.

### Parallel opportunities

- **T001** and **T002** (Phase 1) in parallel.
- **T018** and **T019** (Phase 7) can overlap partially after code freeze.
- **US1** and **US2** implementation can proceed in parallel by different contributors after Phase 2 (coordinate if shared types change).

---

## Parallel example: after Phase 2

```bash
# Contributor A — US1 (demo + ui-spec builders/types)
Tasks T005–T008

# Contributor B — US2 (ui-spec-render normalize + validate + host input)
Tasks T009–T014
```

Merge order: complete both tracks, then run full test/lint matrix (T014, T019).

---

## Implementation strategy

### MVP first (User Story 1 only)

1. Complete Phase 1–2.
2. Complete Phase 3 (US1)—T005–T008.
3. **STOP and VALIDATE**: `ng build ui-spec-demo`, invalid literal experiment, `lint:ui-spec-demo` + `lint:ui-spec`.

### Incremental delivery

1. Setup + Foundational → baseline locked.
2. US1 → demo/ui-spec compile-time safety for reference specs.
3. US2 → render + host boundary honesty; full library test pass.
4. US3–US4 + Polish → documentation, scope sign-off, changelog, CI if needed.

### Suggested MVP scope

- **MVP**: Phase 1–2 + **Phase 3 (US1)** only (tasks **T001–T008**). Delivers **SC-002** for reference specifications in demo and tightens ui-spec tests/types per research.

---

## Summary

| Metric | Value |
|--------|--------|
| **Total tasks** | 21 (T001–T021) |
| **US1** | 4 implementation tasks (T005–T008) + shared setup |
| **US2** | 6 tasks (T009–T014) |
| **US3** | 2 tasks (T015–T016) |
| **US4** | 1 task (T017) |
| **Setup / Foundational / Polish** | T001–T004, T018–T021 |

**Format validation**: Every task uses `- [ ]`, sequential **T###** IDs, optional **[P]** where noted, **[USn]** on user-story phase tasks, and explicit file paths in the description.
