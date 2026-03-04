# Tasks: Intermediate Tasks to Resolve ngx-smz-ui Build Errors

**Input**: Design documents from `/specs/222-fix-ngx-smz-ui-build/`  
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

**Tests**: Not requested; validation is via correct insertion in 221/tasks.md and (when the new phase is executed) build + lint from repo root.

**Organization**: Tasks are grouped by user story so that US1 (new phase inserted and renumerated) and US2 (documentation verified) are independently testable.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2)
- Include exact file paths or command scope in descriptions

## Path Conventions

- **Target task list**: `specs/221-fix-eslint-warnings/tasks.md`
- **This feature docs**: `specs/222-fix-ngx-smz-ui-build/` (plan.md, spec.md, research.md, quickstart.md)
- **Validation**: Repo root for npm commands (`npm run build-prod-smz-ui`, `npm run lint:smz-ui`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify environment and design docs before editing 221/tasks.md

- [x] T001 Verify feature branch and docs: confirm branch is `222-fix-ngx-smz-ui-build` and that `specs/222-fix-ngx-smz-ui-build/plan.md`, `spec.md`, `research.md`, and `quickstart.md` exist
- [x] T002 Open `specs/221-fix-eslint-warnings/tasks.md` and confirm Phase 3 ends with T008 and current Phase 4 starts with "## Phase 4: User Story 2 - Comportamento da lib preservado" and tasks T009–T011; note the exact line or heading where the new block must be inserted (after Phase 3, before current Phase 4)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Define the exact content and renumbering for the new phase so edits are unambiguous

**Checkpoint**: Content and ID mapping are decided before editing 221

- [x] T003 From `specs/222-fix-ngx-smz-ui-build/research.md` and `quickstart.md`, write the exact markdown block for the new Phase 4 (title: "Phase 4: Resolve ngx-smz-ui build errors (intermediate)", Goal, Independent Test, and three tasks: run build and document errors; fix errors in `projects/ngx-smz-ui/src` in batches with build+lint after each batch; run lint and confirm zero — per FR-004, each task independently verifiable)
- [x] T004 Decide renumbering: new phase uses task IDs T009, T010, T011; current 221 T009→T012, T010→T013, T011→T014, T012→T015, T013→T016, T014→T017; current Phase 4→5, Phase 5→6, Phase 6→7; document in a short note or keep in mind for T006

---

## Phase 3: User Story 1 - Build do projeto ngx-smz-ui conclui com sucesso (Priority: P1)

**Goal**: The task list in 221 contains a dedicated phase that, when executed, results in ngx-smz-ui building with zero errors and lint remaining at zero warnings (SC-001, SC-003).

**Independent Test**: After completing this phase, open `specs/221-fix-eslint-warnings/tasks.md` and confirm a "Phase 4: Resolve ngx-smz-ui build errors" block exists between Phase 3 and the next phase, with tasks that reference `npm run build-prod-smz-ui` and `npm run lint:smz-ui`; then (optional) run those commands from repo root to confirm current state.

- [x] T005 [US1] In `specs/221-fix-eslint-warnings/tasks.md`, insert the new Phase 4 block immediately after the Phase 3 section (after the line with T008 and the `---` that follows) and before the current "## Phase 4: User Story 2" heading; new phase must include Goal, Independent Test, and three tasks (T009 run build and document errors, T010 fix build errors in `projects/ngx-smz-ui/src` with batch verification, T011 run lint and confirm zero)
- [x] T006 [US1] In `specs/221-fix-eslint-warnings/tasks.md`, renumber all phases and task IDs after the new Phase 4: current Phase 4→Phase 5, Phase 5→Phase 6, Phase 6→Phase 7; current T009→T012, T010→T013, T011→T014, T012→T015, T013→T016, T014→T017; update any in-document references to phase numbers or task IDs (e.g. in Dependencies & Execution Order, Implementation Strategy)

---

## Phase 4: User Story 2 - Tarefas intermediárias documentadas e ordenadas (Priority: P2)

**Goal**: The 221 task list explicitly shows the new intermediate phase between Phase 3 and the next phase, and each task in that phase is independently verifiable (FR-003, FR-004, SC-002).

**Independent Test**: Read `specs/221-fix-eslint-warnings/tasks.md`; confirm the new phase appears in order and each of its tasks has a clear verification step (run build, run lint, or fix-and-verify).

- [x] T007 [US2] Verify in `specs/221-fix-eslint-warnings/tasks.md` that the new Phase 4 is positioned between Phase 3 and Phase 5 (Comportamento da lib preservado); confirm the three tasks (T009, T010, T011) each include a verifiable action (e.g. "run npm run build-prod-smz-ui", "run npm run lint:smz-ui")
- [x] T008 [US2] Update the Dependencies & Execution Order section in `specs/221-fix-eslint-warnings/tasks.md` so Phase 4 (Resolve ngx-smz-ui build errors) is listed as depending on Phase 3 and Phase 5 depends on Phase 4; adjust "Within Each User Story" or phase order list if present

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final validation and cross-reference

- [x] T009 Run quickstart validation from `specs/222-fix-ngx-smz-ui-build/quickstart.md`: from repo root run `npm run build-prod-smz-ui` and `npm run lint:smz-ui`; document whether both succeed or list current errors (establishes baseline for whoever will execute the new phase)
- [x] T010 [P] In `specs/222-fix-ngx-smz-ui-build/quickstart.md`, ensure "Onde estão as tarefas" and "Fluxo resumido" refer to the new Phase 4 in `specs/221-fix-eslint-warnings/tasks.md` and match the phase title and task IDs (T009–T011 then T012+)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup — defines content and renumbering before editing
- **User Story 1 (Phase 3)**: Depends on Foundational — insert new phase and renumber in 221/tasks.md
- **User Story 2 (Phase 4)**: Depends on US1 — verify order and task verifiability
- **Polish (Phase 5)**: Depends on US2 — run commands and update quickstart if needed

### User Story Dependencies

- **US1 (P1)**: After Foundational; delivers new phase and renumbering in 221/tasks.md
- **US2 (P2)**: After US1; verifies documentation and dependency section

### Parallel Opportunities

- T009 and T010 (Polish) can be done in parallel once T008 is done (T009 = run commands; T010 = edit quickstart).

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (verify branch and docs)
2. Complete Phase 2: Foundational (define new phase content and renumbering)
3. Complete Phase 3: US1 (insert Phase 4 in 221/tasks.md and renumber)
4. **STOP and VALIDATE**: Open 221/tasks.md and confirm new Phase 4 exists and phases/task IDs are consistent
5. Then complete US2 (verification) and Polish

### Incremental Delivery

1. Setup + Foundational → content and IDs defined
2. US1 completo → 221/tasks.md updated (MVP: new phase available for execution)
3. US2 → order and verifiability confirmed
4. Polish → quickstart and baseline documented

---

## Notes

- The new phase in 221 uses task IDs T009, T010, T011 so the existing 221 flow (T001–T008) is unchanged; only phases and IDs after the insertion are renumbered.
- Commands in the new phase: `npm run build-prod-smz-ui` and `npm run lint:smz-ui` from repo root (research.md, quickstart.md).
- Commit after editing 221/tasks.md (T005–T006) and after Polish if quickstart is updated.
- Execution of the new phase (actually fixing build errors in `projects/ngx-smz-ui/src`) is done by whoever follows 221/tasks.md; this feature (222) only adds the phase to the document.
