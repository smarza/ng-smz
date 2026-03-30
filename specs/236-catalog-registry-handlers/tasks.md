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
- **[USn]**: User story from [spec.md](./spec.md) (US1–US4)
- Every task includes at least one concrete file path

---

## Phase 1: Setup (shared)

**Purpose**: Align implementation scope with design artifacts and repo constraints.

- [x] T001 Review build order and library dependency chain in `specs/236-catalog-registry-handlers/quickstart.md` and confirm it matches `specs/236-catalog-registry-handlers/plan.md` (edit `plan.md` only if a gap is found)

---

## Phase 2: Foundational (blocking prerequisites)

**Purpose**: Types, validation hooks, and stable issue codes required before **all** user stories can ship safely.

**⚠️ CRITICAL**: User story phases MUST NOT start until catalog-action validation integration (T006) is complete.

- [x] T002 Add or extend stable validation issue codes (`UNKNOWN_ACTION`, `ACTION_PARAMS`, etc.) in `projects/ngx-smz-ui-spec/src/lib/types/ui-specification-validation-issue.ts`
- [x] T003 [P] Add catalog identity and per-action parameter contract types in `projects/ngx-smz-ui-spec/src/lib/catalog/action-catalog.types.ts` (new file)
- [x] T004 Define protocol element types so `props.action` is **only** the catalog named-action shape `{ name, params }` (single wire format for actions — pre-release product) in `projects/ngx-smz-ui-spec/src/lib/types/json-render-element.types.ts` (and related types in `projects/ngx-smz-ui-spec/src/lib/types/json-render-document.types.ts` if needed)
- [x] T005 Implement `validateCatalogActionReferences` (or equivalent) in `projects/ngx-smz-ui-spec/src/lib/validation/validate-catalog-actions.ts` (new file)
- [x] T006 Integrate catalog-based action validation into `projects/ngx-smz-ui-spec/src/lib/validation/validate-ui-specification.ts`

**Checkpoint**: Invalid documents can be rejected for **unknown action names**, **bad params**, and **unknown kinds** (where catalog-defined) before render (library-level), pending US1 tests and exports.

---

## Phase 3: User Story 1 — Validate specs against a single source of truth (Priority: P1)

**Goal**: Declarative documents are validated against a **versioned catalog**; failures produce **stable, actionable issues** before any interactive render.

**Independent test**: Feed fixtures with unknown action names, invalid params, and unknown kinds — expect validation failures with correct **issue codes** and no reliance on rendering.

### Tests for User Story 1

- [x] T007 [P] [US1] Own the **primary** Vitest coverage matrix for catalog and protocol validation (unknown **action** name, bad **action** params, unknown **element kind** where the catalog enumerates kinds, multi-action screen) in `projects/ngx-smz-ui-spec/src/lib/validation/validate-catalog-actions.spec.ts`; extend `projects/ngx-smz-ui-spec/src/lib/validation/negative-validation.spec.ts` only when a case fits better there; document injected case counts per **SC-003** problem class in a short comment block at the top of the matrix file (or adjacent `*.md` in the same folder) so the 95% bar is auditable
- [x] T008 [P] [US1] Add or extend **overflow** negative cases in `projects/ngx-smz-ui-spec/src/lib/validation/negative-validation.spec.ts` for protocol + catalog edge overlaps **not** covered by **T007**’s primary matrix; avoid duplicating the same fixtures—keep alignment with **T007** and **SC-003**

### Implementation for User Story 1

- [x] T009 [US1] Align JSON-render protocol validation for `Button` / `Link` `action` shapes with named-action rules in `projects/ngx-smz-ui-spec/src/lib/validation/validate-json-render-protocol.ts`
- [x] T010 [US1] Export catalog types, validator entry points, and issue codes from `projects/ngx-smz-ui-spec/src/public-api.ts`
- [x] T011 [US1] Document author-facing catalog validation behavior (stable codes, what is checked) in `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` or `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md` §5.3

**Checkpoint**: US1 is demonstrable via **Vitest** alone (no demo required).

---

## Phase 4: User Story 2 — Named actions reach application behavior safely (Priority: P1)

**Goal**: Renderer and host carry **action identity + params + form context**; demo app exposes a **registry** and **reference handlers** with **allowlist** security and **dispatch-first** documentation.

**Independent test**: Trigger a named action in the demo — host emits payload sufficient for registry routing; out-of-policy operations are refused or no-op per documented rules.

### Tests for User Story 2

- [x] T012 [P] [US2] Add or extend Vitest tests for host/renderer action emission in `projects/ngx-smz-ui-spec-host/src/lib/integration/bindings-actions.spec.ts` (or colocated `*.spec.ts` next to changed components)

### Implementation for User Story 2

- [x] T013 [P] [US2] Model **`SmzRendererActionEvent`** so each emission carries **`actionName`**, **`params`**, form context when applicable, and optional metadata (`projects/ngx-smz-ui-spec-render/src/lib/types/json-render-events.types.ts`). The **instance spec** uses only **`{ name, params }`** (**FR-003**); the TypeScript type may use a discriminated union **by `actionName`** (or equivalent) — **not** a second parallel **document** wire shape.
- [x] T014 [US2] Re-export updated event types from `projects/ngx-smz-ui-spec-render/src/public-api.ts`
- [x] T015 [US2] Preserve full catalog **`{ name, params }`** `action` objects end-to-end in `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts` (`mapButton` and any `Link` / stack paths that synthesize `action` — use catalog action names and params, e.g. `submit_form` + `formId`, `navigate` + destination params)
- [x] T016 [US2] Update runtime validation for tree nodes in `projects/ngx-smz-ui-spec-render/src/lib/validation/validate-spec.ts` to accept **only** catalog named actions per catalog rules
- [x] T017 [US2] Wire button/link click handling to emit extended events in `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts` and `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.html`
- [x] T018 [US2] Emit unified **catalog-named** `action` payloads from `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts` (including `submit_form`, `navigate`, and other §5.12.2 names as `actionName` + `params`) without requiring hosts to re-parse raw specs
- [x] T019 [US2] Update host integration documentation in `projects/ngx-smz-ui-spec-host/docs/host-integration.md` (named actions, registry, security expectations, **state binding vs explicit submit** — **FR-008**; align with `catalog-registry-handler-product.md` §5.7 where applicable)
- [x] T020 [US2] Add application-level **action registry** (injectable token or module providers) under `demo/ui-spec-demo/src/app/` (new folder e.g. `declarative-actions/` or `registry/`)
- [x] T021 [US2] Add **reference handlers** with allowlists for HTTP, Router, and domain **dispatch** in `demo/ui-spec-demo/src/app/`, with demo JSON under `demo/ui-spec-demo/src/assets/ui-spec/`
- [x] T022 [US2] Document **side-effect policy** (prefer `dispatch`, `apiCall` secondary) in `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md` (policy section) or `demo/ui-spec-demo/README.md`

**Checkpoint**: Demo can run named actions with **safe** reference behavior; Vitest covers host/renderer paths.

---

## Phase 5: User Story 3 — Observable proof for each surface (Priority: P1)

**Goal**: **Isolated demos** and **Playwright** specs per handler family and catalog action class; CI remains green with correct **dist/** pre-builds.

**Independent test**: Coverage matrix rows link **demo route** ↔ **e2e file**; CI runs browser tests and fails on regression.

### Tests for User Story 3

- [x] T023 [P] [US3] Add Playwright spec for HTTP registry handler demo in `e2e/ui-spec-registry-http.spec.ts`
- [x] T024 [P] [US3] Add Playwright spec for Router registry handler demo in `e2e/ui-spec-registry-router.spec.ts`
- [x] T025 [P] [US3] Add Playwright spec for NGXS/dispatch registry demo in `e2e/ui-spec-registry-dispatch.spec.ts` (or merge into a single matrix spec if preferred — still one observable scenario per family)

### Implementation for User Story 3

- [x] T026 [P] [US3] Add isolated demo route/page for HTTP handler under `demo/ui-spec-demo/src/app/pages/demos/` with stable `data-testid` hooks
- [x] T027 [P] [US3] Add isolated demo route/page for Router handler under `demo/ui-spec-demo/src/app/pages/demos/` with stable `data-testid` hooks
- [x] T028 [US3] Add isolated demo route/page for dispatch/NGXS handler under `demo/ui-spec-demo/src/app/pages/demos/` (or document dependency if store wiring is shared)
- [x] T029 [US3] Register new demo routes in `demo/ui-spec-demo/src/app/app.routes.ts` (or equivalent routing module for this demo app)
- [x] T030 [US3] Update `.github/workflows/e2e-demos.yml` build steps and `paths:` filters if new path-mapped libraries or demo entrypoints are required for CI
- [x] T031 [US3] Update the coverage matrix in `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md` §8.2 with demo paths and `e2e/*.spec.ts` filenames

**Checkpoint**: SC-001 / SC-002 / SC-005 evidence paths exist (docs + demos + E2E) for **handler families** listed above; **§5.12.2 full coverage** is completed in **Phase 6**.

---

## Phase 6: User Story 2/3 — Core catalog actions §5.12.2 (produto final)

**Goal**: Implement **todas** as ações do núcleo em `catalog-registry-handler-product.md` §5.12.2 — `dispatch`, `navigate`, `submit_form`, `apiCall`, `export_data`, `setState`, `validateForm`, `submitForm`/`submit_form` — com semântica documentada, registry ou runtime interno, demo quando aplicável, e E2E alinhados a **SC-006**.

**Independent test**: Cada linha da tabela §5.12.2 pode ser demonstrada na demo e coberta por teste de browser (ou exceção documentada para runtime puramente interno).

- [x] T036 [US2] Implement reference **dispatch** (NGXS/store) wiring and demo spec in `demo/ui-spec-demo/src/app/` and `demo/ui-spec-demo/src/assets/ui-spec/` (extend **T021** dispatch/registry wiring if it already exists—do not duplicate handlers; merge or close **T021** when **SC-006** for `dispatch` is satisfied here)
- [x] T037 [US2] Implement **navigate** named action with **`url`/`to` aliases** in catalog validator and host payload in `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts`
- [x] T038 [US2] Implement **submit_form** end-to-end as the canonical catalog action in `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts` and `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts` (§5.12.2; **FR-008** — only explicit submit sends form payload per product rules)
- [x] T039 [US2] Implement **apiCall** reference handler with allowlist in `demo/ui-spec-demo/src/app/` and security notes in `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md` §5.6
- [x] T040 [US2] Implement **export_data** handler (csv/pdf/json) in demo or shared helper under `demo/ui-spec-demo/src/app/`
- [x] T041 [US2] Implement **setState** (runtime internal handler and/or registry) for `watch`/cascade flows per `specs/236-catalog-registry-handlers/contracts/named-actions-protocol.md` and FR-013
- [x] T042 [US2] Implement **validateForm** (batch validation + `statePath` result) in renderer/host and `projects/ngx-smz-ui-spec/src/lib/validation/` as needed
- [x] T043 [US2] Implement **submitForm** / **submit_form** alias chain with `validateForm` per FR-013 in `projects/ngx-smz-ui-spec-render/src/lib/` and host (**FR-008** / **FR-013** — gating submit after validation without duplicating bind-state semantics)
- [x] T044 [P] [US3] Add Playwright coverage for each core action not yet covered by T023–T025 in `e2e/` (e.g. `e2e/ui-spec-registry-export.spec.ts`, `e2e/ui-spec-registry-validate-form.spec.ts` — adjust filenames to match matrix)
- [x] T045 [US3] Mark **§5.12.2 Implementado** checkboxes and update §8.2 matrix in `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md`
- [x] T129 [US2] **FR-017**: Implement reference **`log_event`** / **`analytics`** with demo + Playwright to the same bar as other reference actions **or** document **exclusion + rationale** in `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md` §8.2 (no ambiguous “maybe later” row)

---

## Phase 7: User Story 4 — §2 `SmzControlType` (gap doc, linha a linha)

**Source**: `projects/ngx-smz-ui-spec-render/docs/json-render-protocol-coverage-gap.md` §2 + `projects/ngx-smz-ui/src/lib/modules/smz-forms/models/control-types.ts`.  
**Pattern por tarefa**: atualizar `json-render-protocol-element-kinds.ts` / tipos → `validate-json-render-protocol.ts` → `build-protocol-render-tree.ts` → `smz-json-node-host.component.ts` → `validate-spec.ts` → demo JSON em `demo/ui-spec-demo/src/assets/ui-spec/` → Vitest → marcar linha na tabela §2 do gap doc.

- [x] T046 [US4] **§2 #1 `TEXT`**: discriminar modos de `Input` (props `type`/`variant`) para paridade com texto simples em `projects/ngx-smz-ui-spec/src/lib/types/json-render-element.types.ts` e `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts`
- [x] T047 [US4] **§2 #2 `TEXT_AREA`**: kind ou `Input`+textarea em `projects/ngx-smz-ui-spec/src/lib/catalog/json-render-protocol-element-kinds.ts` e mapeamento em `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts`
- [x] T048 [US4] **§2 #3 `TEXT_MASK` / `CONTENT_MASK`**: máscaras declarativas alinhadas a `SmzControlType` em `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts`
- [x] T049 [US4] **§2 #4 `PASSWORD`**: confirmar/estender mapeamento password existente e catalogar props em `projects/ngx-smz-ui-spec/src/lib/validation/validate-json-render-protocol.ts`
- [x] T050 [US4] **§2 #5 `CHECKBOX`**: verificar paridade `Checkbox` kind ↔ core e documentar em `projects/ngx-smz-ui-spec-render/docs/json-render-protocol-coverage-gap.md`
- [x] T051 [US4] **§2 #6 `CHECKBOX_GROUP`**: grupo de checkboxes em `projects/ngx-smz-ui-spec-render/src/lib/registry/node-registry.ts` e template host
- [x] T052 [US4] **§2 #7 `SWITCH`**: toggle/Switch em `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts`
- [x] T053 [US4] **§2 #8 `RADIO`**: grupo de rádio em `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts` e host
- [x] T054 [US4] **§2 #9 `NUMBER` / `DECIMAL`**: `InputNumber` / decimal com validação em `projects/ngx-smz-ui-spec-render/src/lib/validation/validate-spec.ts`
- [x] T055 [US4] **§2 #10 `CURRENCY`**: campo monetário em `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts`
- [x] T056 [US4] **§2 #11 `CALENDAR`**: date picker / calendário em `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts`
- [x] T057 [US4] **§2 #12 `COLOR_PICKER`**: color picker em `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts`
- [x] T058 [US4] **§2 #13 `DROPDOWN`**: select simples em `projects/ngx-smz-ui-spec-render/src/lib/registry/node-registry.ts`
- [x] T059 [US4] **§2 #14 `MULTI_SELECT`**: multi-select em `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts`
- [x] T060 [US4] **§2 #15 `LINKED_DROPDOWN` / `LINKED_MULTISELECT`**: dependências em cadeia + integração com `state`/`watch` em `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts`
- [x] T061 [US4] **§2 #16 `FILE`**: upload de ficheiro em `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts`
- [x] T062 [US4] **§2 #17 `LIST` (lista editável)**: lista editável em `projects/ngx-smz-ui-spec-render/src/lib/nodes/` (wrapper SMZ)
- [x] T063 [US4] **§2 #18 `TAG_AREA` / `AUTOCOMPLETE_TAG_AREA`**: tags/autocomplete em `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts`
- [x] T064 [US4] **§2 #19 `TREE` (campo árvore)**: campo árvore (distinto de kind página `Tree`) em `projects/ngx-smz-ui-spec-render/src/lib/registry/node-registry.ts`
- [x] T065 [US4] **§2 #20 `TEXT_BUTTON`**: padrão texto+botão SMZ em `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts`
- [x] T066 [P] [US3] Demo + Playwright **smoke de formulários** cobrindo subset crítico de §2 em `demo/ui-spec-demo/src/app/pages/demos/` e `e2e/ui-spec-protocol-forms.spec.ts`

---

## Phase 8: User Story 4 — §3 Módulos / superfícies `@ngx-smz/core`

**Source**: gap doc §3. Uma tarefa por **linha** da tabela (kind ou estratégia declarada documentada). Caminhos típicos: `projects/ngx-smz-ui/src/lib/modules/...`, `projects/ngx-smz-ui-spec/src/lib/catalog/json-render-protocol-element-kinds.ts`, `projects/ngx-smz-ui-spec-render/src/lib/`.

- [x] T067 [US4] **§3 `smz-dialogs`**: kind `Dialog`/`Modal` + serviço / presets em `projects/ngx-smz-ui-spec-render/src/lib/nodes/`
- [ ] T068 [US4] **§3 `smz-tables`**: kind `Table`/`DataTable` → `smz-tables` em `projects/ngx-smz-ui-spec-render/src/lib/registry/node-registry.ts`
- [ ] T069 [US4] **§3 `smz-trees`**: kind árvore dados em `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts`
- [ ] T070 [US4] **§3 `smz-tree-with-details`**: árvore + detalhe em `projects/ngx-smz-ui-spec-render/src/lib/nodes/`
- [ ] T071 [US4] **§3 `smz-multi-tables`**: integração com tabs internas em `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts`
- [ ] T072 [US4] **§3 `smz-charts`**: kind `Chart` em `projects/ngx-smz-ui-spec-render/src/lib/registry/node-registry.ts`
- [ ] T073 [US4] **§3 `smz-timeline`**: kind `Timeline` em `projects/ngx-smz-ui-spec-render/src/lib/nodes/`
- [ ] T074 [US4] **§3 `smz-cards` (grids/flip)**: extensão além de `Card` em `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts`
- [ ] T075 [US4] **§3 `smz-menu`**: kind `Menu`/`Menubar` em `projects/ngx-smz-ui-spec-render/src/lib/nodes/`
- [ ] T076 [US4] **§3 `smz-side-content`**: kind `Drawer`/`SidePanel` em `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts`
- [ ] T077 [US4] **§3 `smz-dock`**: kind `Dock` ou doc de exclusão em `specs/236-catalog-registry-handlers/spec.md`
- [ ] T078 [US4] **§3 `smz-layouts`**: integração shell Athena/Hephaestus ou kinds `AppShell` em `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts`
- [ ] T079 [US4] **§3 `smz-toast` / mensagens**: primitiva `Toast` ou política só-host em `projects/ngx-smz-ui-spec-host/docs/host-integration.md`
- [ ] T080 [US4] **§3 `smz-html-viewer`**: kind `HtmlViewer` em `projects/ngx-smz-ui-spec-render/src/lib/nodes/`
- [ ] T081 [US4] **§3 `smz-data-info`**: kind `DataInfo` em `projects/ngx-smz-ui-spec-render/src/lib/nodes/`
- [ ] T082 [US4] **§3 `smz-info-date`**: kind `InfoDate` ou prop em `projects/ngx-smz-ui-spec/src/lib/types/json-render-element.types.ts`
- [ ] T083 [US4] **§3 `smz-documents`**: kind `Documents` ou exclusão documentada
- [ ] T084 [US4] **§3 `smz-export-dialog`**: ligação a ação `export_data` + UI em `demo/ui-spec-demo/src/app/`
- [ ] T085 [US4] **§3 `smz-comments`**: kind `Comments` ou exclusão documentada
- [ ] T086 [US4] **§3 `smz-excels`**: kind `Excel` / exclusão documentada
- [ ] T087 [US4] **§3 `smz-gauge`**: kind `Gauge` em `projects/ngx-smz-ui-spec-render/src/lib/nodes/`
- [ ] T088 [US4] **§3 `smz-faqs`**: kind `Faq` / exclusão documentada
- [ ] T089 [US4] **§3 `smz-messages`**: kind `Messages`/`Alert` em `projects/ngx-smz-ui-spec-render/src/lib/nodes/`
- [ ] T090 [US4] **§3 `smz-notifications`**: kind `Notifications` ou política host
- [ ] T091 [US4] **§3 `smz-access`**: exclusão ou kind domínio em `specs/236-catalog-registry-handlers/spec.md`
- [ ] T092 [US4] **§3 `smz-viewport`**: exclusão ou metadado host
- [ ] T093 [US4] **§3 `smz-ui-block`**: kind `BlockUi` / integração com estado
- [ ] T094 [US4] **§3 `smz-submit`**: alinhar com `submit_form` nomeado em `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts`
- [ ] T095 [US4] **§3 standalones `easy-table`**: kind ou wrapper em `projects/ngx-smz-ui-spec-render/src/lib/registry/node-registry.ts`
- [ ] T096 [US4] **§3 `smz-drag-drop`**: kind `DragDrop` / exclusão documentada
- [ ] T097 [US4] **§3 `smz-ui-guides`**: exclusão ou kind `Guide`
- [ ] T098 [US4] **§3 `inject-content`**: conteúdo dinâmico em diálogo em `projects/ngx-smz-ui-spec-host/src/lib/renderer/ui-declarative-renderer.component.ts` (se aplicável)

---

## Phase 9: User Story 4 — §4.2 PrimeNG “de app” (sem wrapper SMZ de primeiro nível)

**Source**: gap doc §4.2 tabela.

- [ ] T099 [US4] **§4.2 `Tabs`**: kind `Tabs`/`TabView` (já referido na Phase 8 — completar lazy/teclado) em `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts`
- [ ] T100 [US4] **§4.2 `Panel` / `Fieldset`**: kind `Panel` em `projects/ngx-smz-ui-spec/src/lib/catalog/json-render-protocol-element-kinds.ts`
- [ ] T101 [US4] **§4.2 `Accordion`**: kind `Accordion` em `projects/ngx-smz-ui-spec-render/src/lib/nodes/`
- [ ] T102 [US4] **§4.2 `Stepper` / `Steps`**: kinds `Stepper`/`Step` em `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts`
- [ ] T103 [US4] **§4.2 `Splitter`**: kind `Splitter` em `projects/ngx-smz-ui-spec-render/src/lib/nodes/`
- [ ] T104 [US4] **§4.2 `ScrollPanel` / `VirtualScroller`**: kind `ScrollRegion` ou props em `projects/ngx-smz-ui-spec/src/lib/types/json-render-element.types.ts`
- [ ] T105 [US4] **§4.2 `Paginator`**: expor paginação declarativa (isolada ou via `Table`) em `projects/ngx-smz-ui-spec-render/src/lib/nodes/`
- [ ] T106 [US4] **§4.2 `DataView` / `OrderList` / `PickList`**: kinds ou exclusão em `specs/236-catalog-registry-handlers/spec.md`
- [ ] T107 [US4] **§4.2 `Galleria` / `Image`**: kind `Image`/`Gallery` em `projects/ngx-smz-ui-spec-render/src/lib/nodes/`
- [ ] T108 [US4] **§4.2 `Rating` / `Knob` / `Slider`**: kinds de formulário rico em `projects/ngx-smz-ui-spec-render/src/lib/nodes/smz-json-node-host.component.ts`
- [ ] T109 [US4] **§4.2 `Chip` / `AutoComplete`**: alinhar com `Tag` + `Input` em `projects/ngx-smz-ui-spec-render/docs/json-render-protocol-coverage-gap.md` (notas)

---

## Phase 10: User Story 4 — §5.2 Layouts enterprise

**Source**: gap doc §5.2.

- [ ] T110 [US4] **§5.2 Shell** (sidebar + conteúdo): kinds `AppShell`/`SidebarLayout` ou integração `smz-layouts` em `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts`
- [ ] T111 [US4] **§5.2 Grelha / `Column`**: kinds `Grid`/`Column` em `projects/ngx-smz-ui-spec/src/lib/catalog/json-render-protocol-element-kinds.ts`
- [ ] T112 [US4] **§5.2 Secções com scroll**: `ScrollRegion` ou props `Stack` em `projects/ngx-smz-ui-spec/src/lib/types/json-render-element.types.ts`
- [ ] T113 [US4] **§5.2 `Splitter`**: duplicado §4.2 — garantir uma implementação canónica em `projects/ngx-smz-ui-spec-render/src/lib/nodes/`
- [ ] T114 [US4] **§5.2 `Tabs` / `TabPanel`**: coerência com T099 em `projects/ngx-smz-ui-spec-render/src/lib/protocol/build-protocol-render-tree.ts`
- [ ] T115 [US4] **§5.2 `Stepper` / wizard**: coerência com T102
- [ ] T116 [US4] **§5.2 `Drawer` / overlay**: document the **final product choice** for spec Assumptions (**Opção A**: `setState` + visibility only vs **Opção B**: `open_dialog` / `close_dialog` and/or protocol kinds `Dialog`/`Drawer`) in `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md` §5.12.3 before v1 catalog freeze; align **T076** drawer/side-panel behavior and overlay semantics; coordinate with **T113** for a single canonical splitter implementation
- [ ] T117 [US4] **§5.2 `Breadcrumb`**: kind `Breadcrumb` em `projects/ngx-smz-ui-spec-render/src/lib/nodes/`
- [ ] T118 [US4] **§5.2 `Toolbar`**: kind `Toolbar` em `projects/ngx-smz-ui-spec-render/src/lib/nodes/`

---

## Phase 11: §6 checklist + mapeamento genérico + skills (FR-016)

**Source**: gap doc §6 + [spec.md](./spec.md) FR-016.

- [ ] T119 [US4] **§6 item 1**: tabela de mapeamento explícito tipo genérico json-render → kind SMZ em `projects/ngx-smz-ui-spec-render/docs/json-render-smz-type-mapping.md` (novo ficheiro) ou secção dedicada em `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`
- [ ] T120 [US4] **§6 item 2**: aliases / validador para tipos genéricos em `projects/ngx-smz-ui-spec/src/lib/validation/validate-json-render-protocol.ts`
- [ ] T121 [US4] **§6 item 3**: atualizar `.cursor/skills/spec-generation/SKILL.md` e `.cursor/skills/builder-code/SKILL.md` (raiz do repositório) com subconjunto renderizável
- [ ] T122 [US4] Validador reforçado para tipos não mapeados (mensagens estáveis) em `projects/ngx-smz-ui-spec/src/lib/validation/validate-json-render-protocol.ts`
- [ ] T123 [P] [US4] Atualizar checklist rápido § no topo de `projects/ngx-smz-ui-spec-render/docs/json-render-protocol-coverage-gap.md` quando eixos fecharem (**SC-008**)

---

## Phase 12: Polish & cross-cutting concerns

**Purpose**: Changelog, public API docs, contract sync, builder parity for **kinds + actions**, and **SC-004** onboarding evidence.

- [ ] T124 [P] Update root `CHANGELOG.md` for user-visible changes to `@ngx-smz/ui-spec`, `@ngx-smz/ui-spec-render`, `@ngx-smz/ui-spec-host`, and `@ngx-smz/core` where touched
- [ ] T125 [P] Add JSDoc to new public exports in `projects/ngx-smz-ui-spec/src/lib/catalog/action-catalog.types.ts`, `projects/ngx-smz-ui-spec/src/lib/validation/validate-catalog-actions.ts`, and new protocol exports
- [ ] T126 Sync `specs/236-catalog-registry-handlers/contracts/named-actions-protocol.md` and `specs/236-catalog-registry-handlers/contracts/host-action-event-contract.md` with shipped TypeScript contracts
- [ ] T127 [P] Extend `projects/ngx-smz-ui-spec/src/lib/builders/json-render-element-builder.ts` and `projects/ngx-smz-ui-spec/src/lib/builders/ui-specification-document-builder.ts` for named **actions** and **new kinds** introduced em Phases 7–11
- [ ] T128 [US4] Revisão final: marcar tabelas §2–§6 em `projects/ngx-smz-ui-spec-render/docs/json-render-protocol-coverage-gap.md` e §5.12.2 em `projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md` alinhados ao código (**SC-007**, **SC-008**)
- [ ] T130 [P] **SC-004**: Publish a **new team member** walkthrough (minimal catalog + document + handler + demo wiring for one new named action) in `specs/236-catalog-registry-handlers/quickstart.md` and/or `demo/ui-spec-demo/README.md`; rehearse once and record evidence (date, reviewer, actual elapsed time) in `specs/236-catalog-registry-handlers/checklists/catalog-registry-requirements-quality.md` or an adjacent checklist so the path meets **under four hours** in [spec.md](./spec.md) Success Criteria

---

## SC-007: Per-tranche completion (90% bar)

For **SC-007** ([spec.md](./spec.md)): each **approved tranche** is Phases **7–11** (§2 `SmzControlType`, §3 modules, §4.2 PrimeNG, §5.2 layouts, §6 mapping).

- **Denominator:** Total count of task lines (`- [ ]` or `- [x]`) that include a **`Txxx`** id in that phase’s section in **this file** (one unit per `Txxx`).
- **Numerator:** A task counts as **done** for SC-007 when **(1)** at least one **example spec** (fixture or `demo/.../assets/ui-spec/`) exercises the surface, **(2)** **validation** covers the catalog/protocol rules for that item, and **(3)** the **renderer** has a **render path** (no silent drop). Document **exceptions** (skip rationale) in the gap doc or phase notes; they still count in the denominator until closed or explicitly out-of-scope per [spec.md](./spec.md).

---

## Dependencies & execution order

### Phase dependencies

- **Phase 1 (Setup)**: No prerequisites.
- **Phase 2 (Foundational)**: Depends on Phase 1 — **blocks all user stories**.
- **Phase 3 (US1)**: Depends on Phase 2.
- **Phase 4 (US2)**: Depends on Phase 2; **should follow US1** so protocol validation and types stabilize before broad renderer/host changes.
- **Phase 5 (US3)**: Depends on Phase 4 (first E2E wave); may overlap late Phase 4.
- **Phase 6 (§5.12.2 core actions)**: Depends on Phase 4–5 foundation for named actions + registry; completes **SC-006**.
- **Phase 7 (§2 SmzControlType)**: Depends on Phase 3–4; pode sobrepor Phase 6 com cuidado em `json-render-protocol-element-kinds.ts`.
- **Phase 8 (§3 módulos core)**: Depends on Phase 7 para convenções de kind/props; Table/Tree podem paralelizar com equipa separada.
- **Phase 9 (§4.2 PrimeNG app)**: Depends on Phase 8 onde há sobreposição (Tabs, Splitter).
- **Phase 10 (§5.2 layouts)**: Depends on Phase 9 para não duplicar `Tabs`/`Stepper`/`Splitter`.
- **Phase 11 (§6 + FR-016)**: Depends on Phases 7–10 para inventário real de kinds.
- **Phase 12 (Polish)**: Depends on Phases 1–11 conforme pacotes tocados.

### User story dependencies

- **US1**: After Foundational — no dependency on US2/US3/US4.
- **US2**: After Foundational; **logically after US1** validation contracts.
- **US3**: After US2 for handler E2E; extends through Phase 6 for full action matrix.
- **US4**: After Foundational; **Phases 7–11** — paralelizar por ficheiro; coordenar merges em `projects/ngx-smz-ui-spec/src/lib/catalog/json-render-protocol-element-kinds.ts`.

### Parallel opportunities

- **Phase 2**: T003 can run parallel to T002 if no shared edit conflicts; T004 may proceed after T002–T003 are sketched.
- **Phase 3**: T007 and T008 parallel; T009–T011 mostly sequential within US1.
- **Phase 4**: T012 parallel to implementation once event type (T013) is defined; T013–T017 parallel tracks if coordinated (render tree vs node host).
- **Phase 5**: T023–T025 parallel; T026–T027 parallel.
- **Phase 6–11**: Many [P] tasks across `ui-spec` vs `ui-spec-render` vs `ngx-smz-ui` vs demo.
- **Phase 12**: T124–T128 and **T130** parallel where different files.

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
2. **Tranche B — Núcleo §5.12.2**: Phase 6 até fechar **SC-006**.
3. **Tranche C — §2 completo**: Phase 7 (cada `SmzControlType` do gap doc).
4. **Tranche D — §3 módulos core**: Phase 8.
5. **Tranche E — §4.2 PrimeNG app**: Phase 9.
6. **Tranche F — §5.2 layouts enterprise**: Phase 10.
7. **Tranche G — §6 + skills**: Phase 11.
8. **Tranche H**: Phase 12 (polish, builders, CHANGELOG, **SC-004** walkthrough, revisão final gap doc).

### Incremental delivery

Cada tranche deve manter **main** utilizável: testes verdes, documentação de backlog atualizada (**SC-008**), sem “meio kind” sem validador.

### First shippable checkpoint (apenas ordem sugerida, não MVP de negócio)

- Após **Phase 3**: validação de catálogo está sólida (**US1**).
- Após **Phase 6**: ações de referência completas (**SC-006**).
- Após **Phases 7–11**: **US4** alinhado ao gap doc (**SC-007**); após **Phase 12** revisão final (**SC-008**).
- Após **Phase 12** (**T130**): walkthrough **SC-004** publicado e evidência registada na checklist.

---

## Task summary

| Phase | Task IDs | Count |
|-------|----------|------:|
| Setup | T001 | 1 |
| Foundational | T002–T006 | 5 |
| US1 | T007–T011 | 5 |
| US2 | T012–T022 | 11 |
| US3 | T023–T031 | 9 |
| §5.12.2 core actions + FR-017 | T036–T045, T129 | 11 |
| §2 SmzControlType | T046–T066 | 21 |
| §3 módulos core | T067–T098 | 32 |
| §4.2 PrimeNG app | T099–T109 | 11 |
| §5.2 layouts | T110–T118 | 9 |
| §6 + mapping + skills | T119–T123 | 5 |
| Polish + revisão gap + SC-004 | T124–T130 | 6 |
| **Total** | **T001–T031, T036–T130** | **126** |

| User story | Task IDs (approx.) | Count |
|------------|-------------------|------:|
| US1 | T007–T011 | 5 |
| US2 | T012–T022, T036–T043, T129 | 22 |
| US3 | T023–T031, T044–T045, T066 | 12 |
| US4 | T046–T065, T067–T123, T128 | 85 |
| Cross-cutting | T001–T006, T124–T127, T130 | 12 |

**Format validation**: All tasks use `- [ ]`, sequential IDs **T001–T031**, **T036–T130** (T032–T035 reservados/não usados historicamente), optional `[P]`, `[USn]`, and include explicit repository file paths.

---

## Notes

- Prefer **TDD** where listed: add failing Vitest/Playwright first, then implement (constitution-aligned).
- After tasks touching **demos**, run demo build/serve locally and **`pnpm` E2E** scripts per `quickstart.md`.
- Keep **ui-spec** free of imports from `@ngx-smz/ui-spec-render` / `@ngx-smz/ui-spec-host` / `@ngx-smz/core` (Principle XIII).
- **Phase 4 (T012–T022)** e **Phase 6 (T036–T045)** podem sobrepor-se conceptualmente (handlers de referência); ao implementar, **fundir** ou marcar tarefas como concluídas na mesma PR quando o critério **SC-006** estiver satisfeito. Em particular, **T036** depende do wiring de **dispatch** em **T021**—uma única implementação demo deve servir ambas salvo nota explícita de exceção.
- **Phase 7**: cobre **todas** as linhas §2 (#1–#20) com tarefas **T046–T065**; T066 = demo/E2E agregado.
- Linha **§3 `smz-router-params`** (metadados host): documentar em `projects/ngx-smz-ui-spec-host/docs/host-integration.md` em conjunto com **T117**/`navigate` se ainda não existir.
- **T129** (**FR-017**): complete implement-or-exclude before final matrix pass (**T128** / **T045**) so optional analytics actions are not left ambiguous.
- **FR-008** (state binding vs submit): **T019** (docs), **T038**–**T043** (runtime), and **`catalog-registry-handler-product.md` §5.7** — verify coherence when closing Phase 6 and any PR that changes `$bindState` / submit flows.
