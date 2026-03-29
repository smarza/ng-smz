---
description: "Task list for feature 236-catalog-registry-handlers"
---

# Tasks: Catalog, registry and handlers (json-render product completeness)

**Input**: Design documents from `/specs/236-catalog-registry-handlers/`  
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/)

**Tests**: Include **Vitest** unit tasks and **Playwright** E2E tasks per workspace constitution for libraries and demo journeys. **@ngx-smz/ui-spec** MUST NOT add workspace library imports or local package dependencies (Principle XIII).

**CI**: Include tasks to update **`/.github/workflows/e2e-demos.yml`** when demos gain new path-mapped `dist/` dependencies (Principle XI).

**Organization**: Phases follow user story priority after foundational work. **Target = produto final** (catálogo §5.12.2 + kinds/protocolo por tranches em `json-render-protocol-coverage-gap.md`). User stories: **US1–US3** (validação, registry/host, E2E matriz) + **US4** (kinds, formulários, superfícies).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no unmet dependencies)
- **[USn]**: User story from [spec.md](./spec.md) (US1–US3)
- Every task includes at least one concrete file path

---

## Phase 1: Setup (shared)

**Purpose**: Align implementation scope with design artifacts and repo constraints.

- [ ] T001 Review build order and library dependency chain in `specs/236-catalog-registry-handlers/quickstart.md` and confirm it matches `specs/236-catalog-registry-handlers/plan.md` (edit `plan.md` only if a gap is found)

---

## Phase 2: Foundational (blocking prerequisites)

**Purpose**: Types, validation hooks, and stable issue codes required before **all** user stories can ship safely.

**⚠️ CRITICAL**: User story phases MUST NOT start until catalog-action validation integration (T006) is complete.

- [ ] T002 Add or extend stable validation issue codes (`UNKNOWN_ACTION`, `ACTION_PARAMS`, etc.) in `projects/ngx-smz-ui-spec/src/lib/types/ui-specification-validation-issue.ts`
- [ ] T003 [P] Add catalog identity and per-action parameter contract types in `projects/ngx-smz-ui-spec/src/lib/catalog/action-catalog.types.ts` (new file)
- [ ] T004 Extend protocol element types so `props.action` supports named `{ name, params }` alongside legacy submit/navigate in `projects/ngx-smz-ui-spec/src/lib/types/json-render-element.types.ts` (and related types in `projects/ngx-smz-ui-spec/src/lib/types/json-render-document.types.ts` if needed)
- [ ] T005 Implement `validateCatalogActionReferences` (or equivalent) in `projects/ngx-smz-ui-spec/src/lib/validation/validate-catalog-actions.ts` (new file)
- [ ] T006 Integrate catalog-based action validation into `projects/ngx-smz-ui-spec/src/lib/validation/validate-ui-specification.ts`

**Checkpoint**: Invalid documents can be rejected for **unknown action names** and **bad params** before render (library-level), pending US1 tests and exports.

---

## Phase 3: User Story 1 — Validate specs against a single source of truth (Priority: P1)

**Goal**: Declarative documents are validated against a **versioned catalog**; failures produce **stable, actionable issues** before any interactive render.

**Independent test**: Feed fixtures with unknown action names, invalid params, and unknown kinds — expect validation failures with correct **issue codes** and no reliance on rendering.

### Tests for User Story 1

- [ ] T007 [P] [US1] Add Vitest coverage matrix for catalog action validation (unknown name, bad params, multi-action screen) in `projects/ngx-smz-ui-spec/src/lib/validation/validate-catalog-actions.spec.ts`
- [ ] T008 [P] [US1] Extend negative cases in `projects/ngx-smz-ui-spec/src/lib/validation/negative-validation.spec.ts` where they overlap catalog rules

### Implementation for User Story 1

- [ ] T009 [US1] Align JSON-render protocol validation for `Button` / `Link` `action` shapes with named-action rules in `projects/ngx-smz-ui-spec/src/lib/validation/validate-json-render-protocol.ts`
- [ ] T010 [US1] Export catalog types, validator entry points, and issue codes from `projects/ngx-smz-ui-spec/src/public-api.ts`
- [ ] T011 [US1] Document author-facing catalog validation behavior (stable codes, what is checked) in `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` or `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md` §5.3

**Checkpoint**: US1 is demonstrable via **Vitest** alone (no demo required).

---

## Phase 4: User Story 2 — Named actions reach application behavior safely (Priority: P1)

**Goal**: Renderer and host carry **action identity + params + form context**; demo app exposes a **registry** and **reference handlers** with **allowlist** security and **dispatch-first** documentation.

**Independent test**: Trigger a named action in the demo — host emits payload sufficient for registry routing; out-of-policy operations are refused or no-op per documented rules.

### Tests for User Story 2

- [ ] T012 [P] [US2] Add or extend Vitest tests for host/renderer action emission in `projects/ngx-smz-ui-spec-host/src/lib/integration/bindings-actions.spec.ts` (or colocated `*.spec.ts` next to changed components)

### Implementation for User Story 2

- [ ] T013 [P] [US2] Extend `SmzRendererActionEvent` with a named-action variant (`actionName`, `params`, form context, optional metadata) in `projects/ngx-smz-ui-spec-render/src/lib/types/json-render-events.types.ts`
- [ ] T014 [US2] Re-export updated event types from `projects/ngx-smz-ui-spec-render/src/public-api.ts`
- [ ] T015 [US2] Preserve full `action` objects in `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts` (`mapButton` and any `Link` / stack auto-submit paths that synthesize `action`)
- [ ] T016 [US2] Update runtime validation for tree nodes in `projects/ngx-smz-ui-spec-render/src/lib/validation/validate-spec.ts` to accept named actions per catalog rules (while keeping legacy submit/navigate working)
- [ ] T017 [US2] Wire button/link click handling to emit extended events in `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts` and `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.html`
- [ ] T018 [US2] Emit new `action` payloads from `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts` (submit/navigate/named) without requiring hosts to re-parse raw specs
- [ ] T019 [US2] Update host integration documentation in `projects/ngx-smz-ui-spec-host/docs/host-integration.md` (named actions, registry, security expectations, state binding vs submit — **FR-008**)
- [ ] T020 [US2] Add application-level **action registry** (injectable token or module providers) under `demo/ui-spec-demo/src/app/` (new folder e.g. `declarative-actions/` or `registry/`)
- [ ] T021 [US2] Add **reference handlers** with allowlists for HTTP, Router, and domain **dispatch** in `demo/ui-spec-demo/src/app/`, with demo JSON under `demo/ui-spec-demo/src/assets/ui-spec/`
- [ ] T022 [US2] Document **side-effect policy** (prefer `dispatch`, `apiCall` secondary) in `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md` (policy section) or `demo/ui-spec-demo/README.md`

**Checkpoint**: Demo can run named actions with **safe** reference behavior; Vitest covers host/renderer paths.

---

## Phase 5: User Story 3 — Observable proof for each surface (Priority: P2)

**Goal**: **Isolated demos** and **Playwright** specs per handler family and catalog action class; CI remains green with correct **dist/** pre-builds.

**Independent test**: Coverage matrix rows link **demo route** ↔ **e2e file**; CI runs browser tests and fails on regression.

### Tests for User Story 3

- [ ] T023 [P] [US3] Add Playwright spec for HTTP registry handler demo in `e2e/ui-spec-registry-http.spec.ts`
- [ ] T024 [P] [US3] Add Playwright spec for Router registry handler demo in `e2e/ui-spec-registry-router.spec.ts`
- [ ] T025 [P] [US3] Add Playwright spec for NGXS/dispatch registry demo in `e2e/ui-spec-registry-dispatch.spec.ts` (or merge into a single matrix spec if preferred — still one observable scenario per family)

### Implementation for User Story 3

- [ ] T026 [P] [US3] Add isolated demo route/page for HTTP handler under `demo/ui-spec-demo/src/app/pages/demos/` with stable `data-testid` hooks
- [ ] T027 [P] [US3] Add isolated demo route/page for Router handler under `demo/ui-spec-demo/src/app/pages/demos/` with stable `data-testid` hooks
- [ ] T028 [US3] Add isolated demo route/page for dispatch/NGXS handler under `demo/ui-spec-demo/src/app/pages/demos/` (or document dependency if store wiring is shared)
- [ ] T029 [US3] Register new demo routes in `demo/ui-spec-demo/src/app/app.routes.ts` (or equivalent routing module for this demo app)
- [ ] T030 [US3] Update `.github/workflows/e2e-demos.yml` build steps and `paths:` filters if new path-mapped libraries or demo entrypoints are required for CI
- [ ] T031 [US3] Update the coverage matrix in `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md` §8.2 with demo paths and `e2e/*.spec.ts` filenames

**Checkpoint**: SC-001 / SC-002 / SC-005 evidence paths exist (docs + demos + E2E) for **handler families** listed above; **§5.12.2 full coverage** is completed in **Phase 6**.

---

## Phase 6: User Story 2/3 — Core catalog actions §5.12.2 (produto final)

**Goal**: Implement **todas** as ações do núcleo em `catalog-registry-handler-product.md` §5.12.2 — `dispatch`, `navigate`, `submit_form`, `apiCall`, `export_data`, `setState`, `validateForm`, `submitForm`/`submit_form` — com semântica documentada, registry ou runtime interno, demo quando aplicável, e E2E alinhados a **SC-006**.

**Independent test**: Cada linha da tabela §5.12.2 pode ser demonstrada na demo e coberta por teste de browser (ou exceção documentada para runtime puramente interno).

- [ ] T036 [US2] Implement reference **dispatch** (NGXS/store) wiring and demo spec in `demo/ui-spec-demo/src/app/` and `demo/ui-spec-demo/src/assets/ui-spec/`
- [ ] T037 [US2] Implement **navigate** named action with **`url`/`to` aliases** in catalog validator and host payload in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts`
- [ ] T038 [US2] Implement **submit_form** as canonical named action (migration from legacy `type: 'submit'`) in `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts` and `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts`
- [ ] T039 [US2] Implement **apiCall** reference handler with allowlist in `demo/ui-spec-demo/src/app/` and security notes in `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md` §5.6
- [ ] T040 [US2] Implement **export_data** handler (csv/pdf/json) in demo or shared helper under `demo/ui-spec-demo/src/app/`
- [ ] T041 [US2] Implement **setState** (runtime internal handler and/or registry) for `watch`/cascade flows per `specs/236-catalog-registry-handlers/contracts/named-actions-protocol.md` and FR-013
- [ ] T042 [US2] Implement **validateForm** (batch validation + `statePath` result) in renderer/host and `projects/ngx-smz-ui-spec/src/lib/validation/` as needed
- [ ] T043 [US2] Implement **submitForm** / **submit_form** alias chain with `validateForm` per FR-013 in `projects/ngx-smz-ui-spec-render/src/lib/` and host
- [ ] T044 [P] [US3] Add Playwright coverage for each core action not yet covered by T023–T025 in `e2e/` (e.g. `e2e/ui-spec-registry-export.spec.ts`, `e2e/ui-spec-registry-validate-form.spec.ts` — adjust filenames to match matrix)
- [ ] T045 [US3] Mark **§5.12.2 Implementado** checkboxes and update §8.2 matrix in `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md`

---

## Phase 7: User Story 4 — Forms tranche (SmzControlType / protocol)

**Goal**: Close **high-priority** form gaps in `json-render-protocol-coverage-gap.md` §2 via **new kinds** and/or **`Input` + documented `variant`/`type`** aligned to `projects/ngx-smz-ui/src/lib/modules/smz-forms/models/control-types.ts`; extend `projects/ngx-smz-ui-spec/src/lib/catalog/json-render-protocol-element-kinds.ts`, validation, `build-protocol-render-tree.ts`, `smz-json-node-host`, and `node-registry.ts`.

**Tranche 1 (mínimo produto):** `TEXT_AREA`, `RADIO`, `SWITCH`, `DROPDOWN`/`Select`, `NUMBER`/`DECIMAL`, `CALENDAR` (date picker) — implementar na ordem em subtarefas ou PRs incrementais.

- [ ] T046 [US4] Add protocol kinds or `Input` discriminant schema for **TEXT_AREA** in `projects/ngx-smz-ui-spec/src/lib/catalog/json-render-protocol-element-kinds.ts` and `projects/ngx-smz-ui-spec/src/lib/types/json-render-element.types.ts`
- [ ] T047 [P] [US4] Map **TEXT_AREA** / **Input** textarea in `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts` and `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts`
- [ ] T048 [P] [US4] Add **Radio** / **RadioGroup** (or `Input` variant) mapping to SMZ controls in `projects/ngx-smz-ui-spec-render/src/lib/registry/node-registry.ts` and host template
- [ ] T049 [P] [US4] Add **Switch** / toggle mapping to `@ngx-smz/core` in `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts`
- [ ] T050 [US4] Add **Select / Dropdown** (and optional multi-select) declarative props + validation in `projects/ngx-smz-ui-spec/src/lib/validation/validate-json-render-protocol.ts`
- [ ] T051 [US4] Add **number/date** field mapping (NUMBER/DECIMAL/CALENDAR) with `projects/ngx-smz-ui-spec-render/src/lib/validation/validate-spec.ts` updates
- [ ] T052 [P] [US4] Vitest for new form mappings in `projects/ngx-smz-ui-spec-render/src/lib/validation/validate-spec.ts` and/or dedicated `*.spec.ts`
- [ ] T053 [US3] Add demo + Playwright smoke for a **form tranche** screen in `demo/ui-spec-demo/src/app/pages/demos/` and `e2e/`

---

## Phase 8: User Story 4 — Data, overlay, and layout kinds

**Goal**: Add declarative kinds (thin wrappers) for prioritized **data** and **overlay** modules in `json-render-protocol-coverage-gap.md` §3–§5 (e.g. **Table**, **Tree**, **Dialog**, **Drawer**, **Tabs**); register in `node-registry.ts`, map in `build-protocol-render-tree.ts`, validate in catalog; **decide** Opção A vs B for dialog per §5.12.3 and document in `catalog-registry-handler-product.md`.

- [ ] T054 [US4] Decide and document **Dialog/Drawer** strategy (state-only vs `open_dialog` actions + kinds) in `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md` §5.12.3 and `specs/236-catalog-registry-handlers/spec.md` Assumptions
- [ ] T055 [P] [US4] Add **Dialog** / **Modal** kind (or host-driven) with SMZ `smz-dialogs` in `projects/ngx-smz-ui-spec-render/src/lib/nodes/` and `projects/ngx-smz-ui-spec/src/lib/catalog/json-render-protocol-element-kinds.ts`
- [ ] T056 [P] [US4] Add **Drawer** / side panel kind using `smz-side-content` or equivalent in `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts`
- [ ] T057 [US4] Add **DataTable** / **Table** kind mapped to `smz-tables` in `projects/ngx-smz-ui-spec-render/src/lib/registry/node-registry.ts`
- [ ] T058 [US4] Add **Tree** kind mapped to `smz-trees` in `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts`
- [ ] T059 [US4] Add **Tabs** / **TabPanel** kind for declarative tabbed content per gap doc §4.2 in `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts`
- [ ] T060 [P] [US3] Add Playwright demos for **Table** and **Dialog** (minimum) in `e2e/` and routes under `demo/ui-spec-demo/src/app/pages/demos/`
- [ ] T061 [US4] Update `projects/ngx-smz-ui-spec-render/docs/json-render-protocol-coverage-gap.md` checklists and tables for closed items (**SC-008**)

---

## Phase 9: Generic json-render mapping & skills parity

**Goal**: Satisfy **FR-016** — explicit mapping doc + validator behavior for generic json-render example types vs SMZ kinds; update **Cursor/skills** if present under `.cursor/skills/` for spec generation parity.

- [ ] T062 [US4] Add mapping table **json-render generic type → SMZ kind** (or rejection code) in `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` or new `projects/ngx-smz-ui-spec-render/docs/json-render-smz-type-mapping.md`
- [ ] T063 [US4] Implement validator messages for unknown/unmapped generic types in `projects/ngx-smz-ui-spec/src/lib/validation/validate-json-render-protocol.ts` (or dedicated module)
- [ ] T064 [P] [US4] Align `.cursor/skills/spec-generation/SKILL.md` and `.cursor/skills/builder-code/SKILL.md` with renderable kinds and actions (if repo uses these skills)

---

## Phase 10: Polish & cross-cutting concerns

**Purpose**: Changelog, public API docs, contract sync, builder parity for **kinds + actions**.

- [ ] T065 [P] Update root `CHANGELOG.md` for user-visible changes to `@ngx-smz/ui-spec`, `@ngx-smz/ui-spec-render`, `@ngx-smz/ui-spec-host`, and `@ngx-smz/core` where touched
- [ ] T066 [P] Add JSDoc to new public exports in `projects/ngx-smz-ui-spec/src/lib/catalog/action-catalog.types.ts`, `projects/ngx-smz-ui-spec/src/lib/validation/validate-catalog-actions.ts`, and new protocol exports
- [ ] T067 Sync `specs/236-catalog-registry-handlers/contracts/named-actions-protocol.md` and `specs/236-catalog-registry-handlers/contracts/host-action-event-contract.md` with shipped TypeScript contracts
- [ ] T068 [P] Extend `projects/ngx-smz-ui-spec/src/lib/builders/json-render-element-builder.ts` and `projects/ngx-smz-ui-spec/src/lib/builders/ui-specification-document-builder.ts` for named **actions** and **new kinds** introduced in Phases 7–9

---

## Dependencies & execution order

### Phase dependencies

- **Phase 1 (Setup)**: No prerequisites.
- **Phase 2 (Foundational)**: Depends on Phase 1 — **blocks all user stories**.
- **Phase 3 (US1)**: Depends on Phase 2.
- **Phase 4 (US2)**: Depends on Phase 2; **should follow US1** so protocol validation and types stabilize before broad renderer/host changes.
- **Phase 5 (US3)**: Depends on Phase 4 (first E2E wave); may overlap late Phase 4.
- **Phase 6 (§5.12.2 core actions)**: Depends on Phase 4–5 foundation for named actions + registry; completes **SC-006**.
- **Phase 7 (US4 forms)**: Depends on Phase 3–4 (stable validation + renderer patterns); can overlap Phase 6 after catalog types exist.
- **Phase 8 (US4 data/layout)**: Depends on Phase 7 or agreed parallel ownership (different files).
- **Phase 9 (mapping)**: Depends on Phases 7–8 for accurate kind inventory.
- **Phase 10 (Polish)**: Depends on desired feature-complete tranches for touched packages.

### User story dependencies

- **US1**: After Foundational — no dependency on US2/US3/US4.
- **US2**: After Foundational; **logically after US1** validation contracts.
- **US3**: After US2 for handler E2E; extends through Phase 6 for full action matrix.
- **US4**: After Foundational; **Phases 7–9** — can parallelize with Phase 6 once types/registry are stable (coordinate `json-render-protocol-element-kinds.ts` merges).

### Parallel opportunities

- **Phase 2**: T003 can run parallel to T002 if no shared edit conflicts; T004 may proceed after T002–T003 are sketched.
- **Phase 3**: T007 and T008 parallel; T009–T011 mostly sequential within US1.
- **Phase 4**: T012 parallel to implementation once event type (T013) is defined; T013–T017 parallel tracks if coordinated (render tree vs node host).
- **Phase 5**: T023–T025 parallel; T026–T027 parallel.
- **Phase 6–9**: Many [P] tasks across `ui-spec` vs `ui-spec-render` vs demo.
- **Phase 10**: T065–T068 parallel where different files.

---

## Parallel example: User Story 1

```text
# Parallel Vitest additions:
- projects/ngx-smz-ui-spec/src/lib/validation/validate-catalog-actions.spec.ts
- projects/ngx-smz-ui-spec/src/lib/validation/negative-validation.spec.ts
```

---

## Parallel example: User Story 3

```text
# Parallel Playwright specs (after demos exist):
- e2e/ui-spec-registry-http.spec.ts
- e2e/ui-spec-registry-router.spec.ts
- e2e/ui-spec-registry-dispatch.spec.ts
```

---

## Implementation strategy (produto final)

### Tranches recomendadas

1. **Tranche A — Infra de ações**: Phases 1–5 (validação, eventos nomeados, registry, primeira onda E2E).
2. **Tranche B — Núcleo §5.12.2**: Phase 6 até fechar **SC-006** (todas as ações do documento de produto com demo/E2E ou exceção documentada).
3. **Tranche C — Formulários**: Phase 7 (SmzControlType / protocol §2).
4. **Tranche D — Dados & overlays**: Phase 8 (Table, Tree, Dialog, Drawer, Tabs…).
5. **Tranche E — Paridade doc genérica**: Phase 9 (**FR-016**, skills).
6. **Tranche F**: Phase 10 (polish, builders, CHANGELOG).

### Incremental delivery

Cada tranche deve manter **main** utilizável: testes verdes, documentação de backlog atualizada (**SC-008**), sem “meio kind” sem validador.

### First shippable checkpoint (apenas ordem sugerida, não MVP de negócio)

- Após **Phase 3**: validação de catálogo está sólida (**US1**).
- Após **Phase 6**: ações de referência completas (**SC-006**).
- Após **Phase 8–9**: **US4** em estado alinhado com gap doc para a tranche acordada.

---

## Task summary

| Phase | Task IDs | Count |
|-------|----------|------:|
| Setup | T001 | 1 |
| Foundational | T002–T006 | 5 |
| US1 | T007–T011 | 5 |
| US2 | T012–T022 | 11 |
| US3 | T023–T031 | 9 |
| §5.12.2 core actions | T036–T045 | 10 |
| US4 forms | T046–T053 | 8 |
| US4 data/layout | T054–T061 | 8 |
| Mapping & skills | T062–T064 | 3 |
| Polish | T065–T068 | 4 |
| **Total** | **T001–T068** | **64** |

| User story | Task IDs (approx.) | Count |
|------------|-------------------|------:|
| US1 | T007–T011 | 5 |
| US2 | T012–T022, T036–T043 | 21 |
| US3 | T023–T031, T044–T045, T053, T060 | 14 |
| US4 | T046–T049, T050–T064 | 19 |
| Cross-cutting | T001–T006, T065–T068 | 10 |

**Format validation**: All tasks use `- [ ]`, sequential `T###` through **T068**, optional `[P]`, `[USn]` on user-story phases, and include explicit repository file paths.

---

## Notes

- Prefer **TDD** where listed: add failing Vitest/Playwright first, then implement (constitution-aligned).
- After tasks touching **demos**, run demo build/serve locally and **`pnpm` E2E** scripts per `quickstart.md`.
- Keep **ui-spec** free of imports from `@ngx-smz/ui-spec-render` / `@ngx-smz/ui-spec-host` / `@ngx-smz/core` (Principle XIII).
- **Phase 4 (T012–T022)** e **Phase 6 (T036–T045)** podem sobrepor-se conceptualmente (handlers de referência); ao implementar, **fundir** ou marcar tarefas como concluídas na mesma PR quando o critério **SC-006** estiver satisfeito.
- **Tranche de formulários** (Phase 7): a lista TEXT_AREA … CALENDAR é **mínimo**; linhas adicionais da tabela §2 do gap doc (máscaras, ficheiro, árvore como campo, …) entram em **sub-tranches** futuras ou expandem `tasks.md` — atualizar o doc de lacunas quando fechar cada grupo.
