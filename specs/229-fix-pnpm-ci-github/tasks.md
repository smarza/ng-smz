---

description: "Task list for Fix CI pnpm version conflict"

---

# Tasks: Fix CI pnpm version conflict

**Input**: Design documents from `F:\Repositories\Lib\ng-smz-02\specs\229-fix-pnpm-ci-github\`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: No new Vitest or Playwright test-file tasks—validation is workflow success and manual checks per plan (constitution: E2E job must pass after fix).

**Organization**: Tasks follow user stories from spec.md (US1 P1, US2 P2).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: [US1] or [US2] for user-story phases only

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Align on scope and baseline repository state before edits.

- [x] T001 Read scope and acceptance criteria in `F:\Repositories\Lib\ng-smz-02\specs\229-fix-pnpm-ci-github\spec.md` and implementation summary in `F:\Repositories\Lib\ng-smz-02\specs\229-fix-pnpm-ci-github\plan.md`

- [x] T002 [P] Read decisions in `F:\Repositories\Lib\ng-smz-02\specs\229-fix-pnpm-ci-github\research.md` and rules in `F:\Repositories\Lib\ng-smz-02\specs\229-fix-pnpm-ci-github\contracts\e2e-pnpm-setup-contract.md`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Confirm blast radius before changing the workflow.

**⚠️ CRITICAL**: Complete before editing `e2e-demos.yml` for production correctness.

- [x] T003 Search `F:\Repositories\Lib\ng-smz-02\.github\workflows\` for `pnpm/action-setup` and record whether any workflow besides `F:\Repositories\Lib\ng-smz-02\.github\workflows\e2e-demos.yml` sets `with.version` conflicting with `F:\Repositories\Lib\ng-smz-02\package.json` `packageManager`

**Checkpoint**: Baseline understood—only `e2e-demos.yml` needs change for this feature (per plan), or additional files are listed for follow-up.

---

## Phase 3: User Story 1 - Restore passing e2e demo pipeline (Priority: P1) 🎯 MVP

**Goal**: **Setup pnpm** in CI completes; job reaches install and E2E steps without “multiple versions” error.

**Independent Test**: GitHub Actions run of **E2E Demos (Playwright)** shows green **Setup pnpm** and proceeds past **Install dependencies**.

### Implementation for User Story 1

- [x] T004 [US1] Edit `F:\Repositories\Lib\ng-smz-02\.github\workflows\e2e-demos.yml`: remove the conflicting `version` input from the **Setup pnpm** step (`pnpm/action-setup@v4`) so root `packageManager` in `F:\Repositories\Lib\ng-smz-02\package.json` is the sole pin (omit empty `with:` if applicable)

- [x] T005 [US1] From repository root `F:\Repositories\Lib\ng-smz-02\`, run local smoke per `F:\Repositories\Lib\ng-smz-02\specs\229-fix-pnpm-ci-github\quickstart.md` section 2 (`pnpm install --frozen-lockfile`, then optional `pnpm exec playwright install chromium` and `pnpm run e2e:ci` if time permits)

- [x] T006 [US1] Push branch and verify in GitHub Actions that workflow **E2E Demos (Playwright)** job `e2e-demos` passes **Setup pnpm** on at least one run (PR or `workflow_dispatch` per permissions)

**Checkpoint**: User Story 1 satisfied—merge-blocking E2E job can run again past pnpm setup.

---

## Phase 4: User Story 2 - Single authoritative pnpm version for CI (Priority: P2)

**Goal**: Maintainers see one clear rule: pnpm version comes from root `packageManager`, not a duplicate workflow pin.

**Independent Test**: Review `e2e-demos.yml` and `package.json` together—no incompatible duplicate version declarations; optional comment documents policy (FR-004).

### Implementation for User Story 2

- [x] T007 [US2] Add a brief maintainer comment on the **Setup pnpm** step in `F:\Repositories\Lib\ng-smz-02\.github\workflows\e2e-demos.yml` stating pnpm follows root `F:\Repositories\Lib\ng-smz-02\package.json` `packageManager` (per `F:\Repositories\Lib\ng-smz-02\specs\229-fix-pnpm-ci-github\contracts\e2e-pnpm-setup-contract.md` PV-003)

- [x] T008 [US2] Verify `F:\Repositories\Lib\ng-smz-02\.github\workflows\e2e-demos.yml` contains no `version` key under `pnpm/action-setup` that conflicts with `F:\Repositories\Lib\ng-smz-02\package.json` `packageManager` (acceptance review for US2)

**Checkpoint**: User Story 2 satisfied—documented single source of truth for future bumps.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Align related docs and close the loop.

- [x] T009 Confirm install/browser/test commands in `F:\Repositories\Lib\ng-smz-02\specs\223-playwright-demo-e2e\contracts\ci-merge-gate-contract.md` still match steps in `F:\Repositories\Lib\ng-smz-02\.github\workflows\e2e-demos.yml` after edits (update contract only if drift found)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies—start immediately.
- **Phase 2 (Foundational)**: Depends on Phase 1—blocks workflow edits in Phase 3.
- **Phase 3 (US1)**: Depends on Phase 2 completion.
- **Phase 4 (US2)**: Depends on Phase 3 **T004** at minimum (same file); recommended after **T006** so comment lands on a green workflow.
- **Phase 5 (Polish)**: Depends on Phases 3–4 when contract cross-check is meaningful.

### User Story Dependencies

- **User Story 1 (P1)**: After Phase 2. No dependency on US2.
- **User Story 2 (P2)**: Depends on US1 **T004** (workflow structure fixed); **T007–T008** can follow **T006** for safest ordering.

### Within Each User Story

- US1: **T004** → **T005** → **T006** (edit, local verify, CI verify).
- US2: **T007** → **T008** (comment, then review acceptance).

### Parallel Opportunities

- **T001** and **T002** are parallelizable ([P])—different files, no ordering constraint.
- No parallel tasks within US1 after **T004** (same workflow file and sequential verification).
- **T009** can run after **T004** in parallel with **T005** only if limited to read-only comparison (optional); safest: run **T009** after workflow is final.

---

## Parallel Example: Setup (Phase 1)

```text
# Run together on different files:
Task T001: Read spec.md and plan.md under specs/229-fix-pnpm-ci-github/
Task T002: Read research.md and contracts/e2e-pnpm-setup-contract.md under specs/229-fix-pnpm-ci-github/
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 (T001–T002) and Phase 2 (T003).
2. Complete Phase 3 (T004–T006)—**stop here** if the only goal is a green pipeline.
3. Validate independently: CI **Setup pnpm** green.

### Incremental Delivery

1. Setup + Foundational → T001–T003.
2. US1 → T004–T006 (MVP).
3. US2 → T007–T008 (policy comment + review).
4. Polish → T009.

### Parallel Team Strategy

- Developer A: T001 + T003 (scope + repo search).
- Developer B: T002 (reads contracts while A searches)—minimal overlap.
- After T003: single assignee for T004–T008 recommended (same YAML file).

---

## Notes

- Exact Windows paths are used for LLM execution in this workspace; adjust to relative paths in reviews if preferred.
- No CHANGELOG or library package tasks per `F:\Repositories\Lib\ng-smz-02\specs\229-fix-pnpm-ci-github\plan.md`.
- If **T003** finds another conflicting workflow, add a follow-up task file or extend T004 scope before merging.
