---
description: "Task list for feature 230-ui-spec-ui-render (JSON-Render product stack)"
---

# Tasks: JSON-Render product stack (ui-spec + ui-render)

**Input**: Design documents from `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`

**Tests**: Per `spec.md` engineering alignment and `.specify/memory/constitution.md`: **Vitest** for unit tests on **`@ngx-smz/ui-spec`** and **`@ngx-smz/ui-render`**; **Playwright** for E2E when **demos** (or chosen consumer) exercises user-facing flows.

**CI**: Include tasks to update **`F:\Repositories\Lib\ng-smz\.github\workflows\e2e-demos.yml`** when **demos** consumes new path-mapped libraries (Principle XI).

**Organization**: Phases follow **user story priority** from `spec.md` (P1 stories first, then P2). **US3b** is a separate phase with label **[US3b]**. **US7** (demo API) is scheduled **before** **US6** (TabView + fetch) so endpoints and CORS/proxy exist before **demos** integration (**T049**–**T053** → **T054**–**T059**).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable (different files, no blocking dependency on incomplete sibling tasks)
- **[Story]**: `[US1]` … `[US5]`, `[US3b]` for User Story 3b
- Every description includes at least one **concrete file path**

---

## Phase 1: Setup (shared infrastructure)

**Purpose**: Create Angular library projects and workspace wiring for **`@ngx-smz/ui-spec`** and **`@ngx-smz/ui-render`**.

- [X] T001 Create `projects/ngx-smz-ui-spec/` and `projects/ngx-smz-ui-render/` library layouts (`ng-package.json`, `tsconfig.lib.json`, `tsconfig.lib.prod.json`, `tsconfig.spec.json`, `src/public-api.ts`) per `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\plan.md`
- [X] T002 Register `ngx-smz-ui-spec` and `ngx-smz-ui-render` projects in `F:\Repositories\Lib\ng-smz\angular.json` (build, test, lint targets mirroring `ngx-smz-json-render`)
- [X] T003 [P] Add `@ngx-smz/ui-spec` and `@ngx-smz/ui-render` entries to `paths` in `F:\Repositories\Lib\ng-smz\tsconfig.json` pointing to `./dist/ngx-smz-ui-spec` and `./dist/ngx-smz-ui-render`
- [X] T004 [P] Set `name`, `version`, and `peerDependencies` in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\package.json` and `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\package.json` (ui-render peers: `@ngx-smz/core`, `@angular/core`; ui-spec: no `@ngx-smz/*` per **FR-004**)
- [X] T005 Add `build`, `test`, and `lint` npm scripts for the new libraries in `F:\Repositories\Lib\ng-smz\package.json` (mirror `ngx-smz-json-render` script patterns)
- [X] T006 [P] Add ESLint invocation scripts for `projects/ngx-smz-ui-spec/src/**/*.ts` and `projects/ngx-smz-ui-render/src/**/*.ts` in `F:\Repositories\Lib\ng-smz\package.json`

---

## Phase 2: Foundational (blocking prerequisites)

**Purpose**: Minimal validation surface, renderer host contract types, tracked artifacts, and test harness—**must complete before user story phases**.

**Checkpoint**: `ng build ngx-smz-ui-spec`, `ng build ngx-smz-ui-render` (after `ng build ngx-smz-ui`), and Vitest entrypoints succeed.

- [X] T007 Implement initial `public-api.ts` exports for `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\public-api.ts` and `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\src\public-api.ts`
- [X] T008 Create versioned **protocol coverage matrix** skeleton at `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\protocol-coverage-matrix.md` (**FR-012**)
- [X] T009 [P] Create **core capability gap log** skeleton at `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\core-capability-gap-log.md` (**FR-016**)
- [X] T010 Implement first-pass specification validation entry point in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\validation\` aligned with `F:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\docs\json-render-documentation.md`
- [X] T011 Define structured validation/render outcome types for hosts in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\src\lib\` matching `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\contracts\renderer-host-channel.md` (**FR-010**)
- [X] T012 Add Vitest configuration and `angular.json` test targets for `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\vitest.config.ts` and `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\vitest.config.ts` (follow `F:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\vitest.config.ts` patterns)

---

## Phase 3: User Story 1 — Interchangeable specs (Priority: P1) — MVP core

**Goal**: One protocol contract: playground-shaped JSON and builder output both validate and flow through the same pipeline; structured failures on the host channel (**FR-006**, **FR-010**, **FR-011**).

**Independent test**: `login-spec-playground`-style document plus an equivalent builder-produced value both pass validation and reach the same renderer integration without source-specific adapters.

### Tests for User Story 1

- [X] T013 [P] [US1] Add Vitest suite `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\validation\validate-ui-specification.us1.spec.ts` using a playground-shaped JSON fixture
- [X] T014 [P] [US1] Add Vitest suite `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\src\lib\ui-render-input.us1.spec.ts` asserting JSON vs `Build()` outputs are treated as one canonical input type

### Implementation for User Story 1

- [X] T015 [US1] Add reference fixture JSON (e.g. playground login) under `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\testing\fixtures\` (or shared test assets path documented in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\README.md`)
- [X] T016 [US1] Expose a single canonical **specification input** type/API in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\src\lib\` consumed by the declarative renderer (**FR-011**)
- [X] T017 [US1] Route validation failures through host-observable structured outputs in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\src\lib\` (no false success UI for invalid specs—**FR-010**)
- [X] T018 [US1] Update interchangeability notes in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\README.md` and cross-link `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\contracts\ui-spec-protocol.md`

**Checkpoint**: US1 acceptance scenarios 1–2 satisfied for the chosen reference fixture; scenario 3 pending full builders (**US2**).

---

## Phase 4: User Story 2 — Generic contracts and fluent builders (Priority: P1)

**Goal**: **`@ngx-smz/ui-spec`** models **100%** of the normative protocol with **fluent builders** and reactive **`Build()`**; public API uses **json-render vocabulary** only (**FR-002**, **FR-004**, **FR-013**).

**Independent test**: `Build()` output is semantically equivalent to conformant JSON for the same screen; package exports contain **no** SMZ component names.

### Tests for User Story 2

- [X] T019 [P] [US2] Add Vitest `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\builders\builders-round-trip.spec.ts` for builder vs JSON semantic equivalence on representative trees

### Implementation for User Story 2

- [X] T020 [P] [US2] Implement protocol TypeScript models under `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\types\` covering the normative document surface
- [X] T021 [US2] Extend validators under `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\validation\` to cover full protocol constructs (state, expressions, repeat, bindings, visibility, watchers, validation, actions—per **FR-013**)
- [X] T022 [US2] Implement fluent builders with reactive `Build()` in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\builders\` (see `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\research.md`)
- [X] T023 [US2] Finalize `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\public-api.ts` exports and run a manual audit that **no SMZ catalog names** leak on public symbols (**FR-004**)
- [X] T024 [P] [US2] Add curated negative JSON fixtures under `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\testing\negative-fixtures\` and Vitest `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\validation\negative-validation.spec.ts` asserting **structured** errors for malformed tree, unknown kinds, and invalid action targets (**SC-003**)

**Checkpoint**: **US1** scenario 3 achievable (JSON vs `Build()` indistinguishable at renderer boundary).

---

## Phase 5: User Story 3 — SMZ catalog rendering (Priority: P1)

**Goal**: **`@ngx-smz/ui-render`** maps protocol kinds to **`@ngx-smz/core`**; unsupported kinds fail explicitly; runtime spec updates re-validate without destroying the renderer (**FR-005**, **FR-006**, **FR-012**, **FR-014**).

**Independent test**: Supported specs render real SMZ controls; unsupported/missing mappings yield structured errors; JSON and builder inputs behave identically.

### Tests for User Story 3

- [X] T025 [P] [US3] Add Vitest `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\src\lib\catalog\unsupported-kind.spec.ts` for explicit failure payloads
- [X] T026 [P] [US3] Add Vitest `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\src\lib\renderer\spec-replace.spec.ts` for runtime specification replacement behavior

### Implementation for User Story 3

- [X] T027 [US3] Implement SMZ **catalog mapping** (protocol kind → core component/props) in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\src\lib\catalog\`
- [X] T028 [US3] Implement the main declarative renderer in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\src\lib\renderer\` using validated `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\` types
- [X] T029 [US3] Update `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\protocol-coverage-matrix.md` with support status for implemented capabilities (**SC-005**)
- [X] T030 [US3] Add a **demos** sample route under `F:\Repositories\Lib\ng-smz\projects\demos\src\app\` (new feature folder as needed) that renders the same reference screen from **(1)** playground-style JSON and **(2)** equivalent `Build()` output through **`@ngx-smz/ui-render`**, enabling **FR-009** / **SC-001** side-by-side review

**Checkpoint**: **FR-009** demonstrable parity is implemented in **demos** via **T030** (playground JSON + builder path).

---

## Phase 6: User Story 3b — Production interactivity (Priority: P1)

**Goal**: Matrix-supported **one-way/two-way bindings**, **actions**, and **NGXS/core-aligned** host integration; no silent no-ops for supported rows; best-effort keyboard/focus (**FR-014**, **FR-015**, **FR-018**).

**Independent test**: For matrix-**supported** flows, state edits and actions produce host-visible outcomes; **not-supported** matrix rows still fail explicitly (**FR-014**).

### Tests for User Story 3b

- [X] T031 [P] [US3b] Add Vitest integration tests under `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\src\lib\integration\bindings-actions.spec.ts` for supported bindings/actions
- [X] T032 [P] [US3b] Add or extend Playwright spec under `F:\Repositories\Lib\ng-smz\e2e\` for keyboard primary flow on the **demos** route introduced in **T030** when available (**SC-007**), or document manual keyboard checklist in `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\protocol-coverage-matrix.md`

### Implementation for User Story 3b

- [X] T033 [US3b] Document host integration (state, dispatch, NGXS patterns) in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\docs\host-integration.md` (**FR-015**)
- [X] T034 [US3b] Implement binding and action wiring for matrix-supported features in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\src\lib\renderer\` and related `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\src\lib\integration\`
- [X] T035 [US3b] Log any **core** gaps encountered in `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\core-capability-gap-log.md` with decisions (**FR-016**, **SC-006**)

---

## Phase 7: User Story 4 — Agent skills (Cursor + Copilot) (Priority: P2)

**Goal**: Two skills × two platforms: **spec generation** and **builder code**; same protocol rules (**FR-007**, **FR-008**).

**Independent test**: Packaged artifacts exist for Cursor and Copilot; reviewer can trace identical behavioral rules.

### Implementation for User Story 4

- [X] T036 [P] [US4] Add Cursor **spec-generation** skill under `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\docs\references\skills\spec-generation\` (canonical copy; document in `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\quickstart.md` and `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\skills-parity.md`)
- [X] T037 [P] [US4] Add Cursor **builder-code** skill under `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\docs\references\skills\builder-code\` (same canonical base as T036)
- [X] T038 [P] [US4] Add GitHub Copilot instruction/prompt files under `F:\Repositories\Lib\ng-smz\.github\` (e.g. instructions or copilot prompts) mirroring T036–T037 behavior
- [X] T039 [US4] Add `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\skills-parity.md` listing Cursor vs Copilot packaging and intentional differences only where required (**User Story 4** acceptance 4)

---

## Phase 8: User Story 5 — Consumer workflow (Priority: P2)

**Goal**: Repeatable **prompt → spec → builder → host renderer** path without MVP-only shortcuts (**User Story 5**).

**Independent test**: New developer can follow published docs for a sample screen.

### Implementation for User Story 5

- [X] T040 [US5] Finalize end-to-end workflow in `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\quickstart.md` with final package names, build order, and **demos** entry points
- [X] T041 [US5] Add consumer-focused README section in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\README.md` linking to `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\quickstart.md`

---

## Phase 9: User Story 7 — Demo HTTP service for supplier specifications (Priority: P2)

**Goal**: **Minimal .NET 10** project in-repo, **no auth**, **two** GET endpoints returning JSON UI specs—supplier **list** (icons + colored tags) and **create supplier** **form** (**FR-024**, **A-010**).

**Independent test**: `dotnet run` the project; `curl` both URLs; paste JSON into validation; responses are conformant UI specifications.

### Implementation for User Story 7

- [X] T049 [US7] Scaffold ASP.NET Core minimal API targeting **`net10.0`** under `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo-api\` (`*.csproj`, `Program.cs`, `Properties/launchSettings.json`) per `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\plan.md`
- [X] T050 [P] [US7] Implement `GET /api/demo/suppliers-list-spec` returning embedded or generated JSON for a **card + supplier list** with **icons** and **colored tags** in `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo-api\` (e.g. `Specs\SuppliersListSpec.cs` or `Program.cs` map group)
- [X] T051 [P] [US7] Implement `GET /api/demo/suppliers-create-form-spec` returning JSON for a **create supplier** **form** card in `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo-api\`
- [X] T052 [US7] Enable **CORS** for `http://localhost:4105` on the Kestrel pipeline **or** add `F:\Repositories\Lib\ng-smz\projects\demos\proxy.conf.json` + `angular.json` `serve` proxy so browser calls are same-origin—document chosen port in `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo-api\README.md`
- [X] T053 [P] [US7] Add `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo-api\README.md` with `dotnet run`, default URL, and curl examples aligned with `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\contracts\demo-api-contract.md`

**Checkpoint**: **SC-010** both endpoints return specs **`ui-render`** accepts; visual smoke shows list richness + form card.

---

## Phase 10: User Story 6 — Tabbed demo: static JSON, builder, and API (Priority: P2)

**Goal**: **PrimeNG TabView** with **three** tabs—each with its **own** `ngx-smz-ui-declarative-renderer`; **API** tab has **no** spec until **fetch** (**FR-022**, **FR-023**, **SC-009**). **Depends on** Phase 9 for real HTTP responses (or stub until **T052**).

**Independent test**: Open `http://localhost:4105/ui-spec-ui-render`, switch tabs: asset JSON and builder render immediately; **API** tab is empty until **fetch**, then renders; failures show user-visible errors if the service is down.

### Tests for User Story 6

- [X] T054 [P] [US6] Add or extend Playwright spec under `F:\Repositories\Lib\ng-smz\e2e\` to assert TabView presence and three tab panels (`data-testid` on `F:\Repositories\Lib\ng-smz\projects\demos\src\app\pages\demos\ui-spec-ui-render\ui-spec-ui-render-demo.component.html`); mock or skip API fetch in CI if the .NET demo API is not started in the workflow

### Implementation for User Story 6

- [X] T055 [US6] Replace the two-column layout with **PrimeNG `TabView`** and three `p-tabPanel` sections in `F:\Repositories\Lib\ng-smz\projects\demos\src\app\pages\demos\ui-spec-ui-render\ui-spec-ui-render-demo.component.html`
- [X] T056 [P] [US6] Import `TabView` / `TabPanel` (or standalone PrimeNG modules used elsewhere) in `F:\Repositories\Lib\ng-smz\projects\demos\src\app\pages\demos\ui-spec-ui-render\ui-spec-ui-render-demo.component.ts` or the owning `NgModule` / route config under `F:\Repositories\Lib\ng-smz\projects\demos\src\app\pages\demos\ui-spec-ui-render\`
- [X] T057 [US6] Refactor `F:\Repositories\Lib\ng-smz\projects\demos\src\app\pages\demos\ui-spec-ui-render\ui-spec-ui-render-demo.component.ts` to hold **separate** spec signals: asset JSON (existing `HttpClient` load), builder `Build()` output, and **API** spec **`null`** until fetch; wire **fetch** button(s) and **error** state for failed HTTP/validation (**FR-023**, spec edge cases)
- [X] T058 [P] [US6] Update tab panel styles in `F:\Repositories\Lib\ng-smz\projects\demos\src\app\pages\demos\ui-spec-ui-render\ui-spec-ui-render-demo.component.scss` (or co-located stylesheet) for vertical spacing and readable outcomes per template readability rules
- [X] T059 [US6] Provide `HttpClient` + base URL for the demo API via `provideHttpClient()` and `F:\Repositories\Lib\ng-smz\projects\demos\src\environments\environment.ts` / `environment.development.ts` (or `proxy.conf.json` relative URLs) so the **API** tab calls paths from `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\contracts\demo-api-contract.md` (must match **T052** CORS/proxy choice)

**Checkpoint**: **SC-009** tab checklist passes; **API** tab does not show other tabs’ specs.

---

## Phase 11: Polish and cross-cutting concerns

**Purpose**: Migration, CI, changelog, roadmap notes, quality gates; **follow-up** for **US6**/**US7** integration.

### Prior milestone (complete)

- [X] T042 [P] Refactor `F:\Repositories\Lib\ng-smz\projects\ngx-smz-json-render\src\lib\validation\validate-spec.ts` (and related imports) to delegate to or align with `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\lib\validation\` per **A-002** (preserve public API or document breaking changes)
- [X] T043 Update `F:\Repositories\Lib\ng-smz\.github\workflows\e2e-demos.yml` pre-build steps and `paths:` when `F:\Repositories\Lib\ng-smz\projects\demos\` imports `@ngx-smz/ui-spec` or `@ngx-smz/ui-render`
- [X] T044 [P] Update `F:\Repositories\Lib\ng-smz\CHANGELOG.md` for user-visible **ui-spec** / **ui-render** (and **json-render** migration if applicable); **link** to `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\protocol-coverage-matrix.md` when renderer support changes (**SC-005**)
- [X] T045 [P] Add roadmap tracking lines for **i18n** (**A-008**) and **observability hooks** (**A-009**) in `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\protocol-coverage-matrix.md` or `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\roadmap-notes.md`
- [X] T046 [P] Add concise **JSDoc** (or repo-standard doc comments) on every **public** export from `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\src\public-api.ts` and `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\src\public-api.ts` and other publicly exported symbols per `.specify/memory/constitution.md` Principle IV
- [X] T047 [P] Add `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\performance-and-review.md` documenting the qualitative **FR-020** bar, optional numeric budgets for CI/benchmarks (not spec caps), and an **SC-008** stakeholder responsiveness review checklist for matrix-supported demos
- [X] T048 Run ESLint on new library paths with zero warnings; fix issues in `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-spec\` and `F:\Repositories\Lib\ng-smz\projects\ngx-smz-ui-render\` per constitution Principle II (**complete after T046 JSDoc pass where applicable**)

### Post–US6 / US7 (open)

- [ ] T060 [P] Reconcile `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\quickstart.md` with final TabView behavior, **demos** port **4105**, and demo API **Kestrel** URL/proxy after **T052**–**T059** land
- [ ] T061 [P] Update `F:\Repositories\Lib\ng-smz\CHANGELOG.md` for user-visible **demos** changes and addition of `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo-api\` when shipped
- [ ] T062 [P] Optionally extend `F:\Repositories\Lib\ng-smz\.github\workflows\e2e-demos.yml` with `paths:` for `demo/ui-spec-demo-api/` and/or `dotnet build` if CI must build the demo API; if **local-only**, document that in `F:\Repositories\Lib\ng-smz\demo\ui-spec-demo-api\README.md` per `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\plan.md`
- [ ] T063 Run ESLint on `F:\Repositories\Lib\ng-smz\projects\demos\src\app\pages\demos\ui-spec-ui-render\` after **T055**–**T059** and fix to zero warnings

---

## Dependencies and execution order

### Phase dependencies

| Phase | Depends on |
|-------|------------|
| Phase 1 Setup | — |
| Phase 2 Foundational | Phase 1 |
| Phase 3 US1 | Phase 2 |
| Phase 4 US2 | Phase 2 (US1 can overlap minimally; **US1** scenario 3 needs **US2**) |
| Phase 5 US3 | Phase 2; **recommended** after Phase 4 for full type coverage |
| Phase 6 US3b | Phase 5 (renderer + catalog) |
| Phase 7 US4 | Phase 4 (stable builder surface) |
| Phase 8 US5 | Phase 7 (skills reference final APIs) — can proceed in parallel with Phase 11 polish after Phase 4 |
| Phase 9 US7 | Phase 2 (no Angular blocker); **recommended** after Phase 5 **US3** so spec JSON matches renderer capabilities |
| Phase 10 US6 | Phase 5 **US3** (demos renderer); **Phase 9 US7** for end-to-end fetch (can stub **API** tab until **T052**) |
| Phase 11 Polish (T042–T048) | Phases 3–6 for accurate migration and CI |
| Phase 11 Polish (T060–T063) | Phases 9–10 for docs/CI/eslint on TabView + demo API |

### User story dependencies

- **US1**: After Foundational; **full** acceptance needs **US2** for builder parity.
- **US2**: After Foundational; completes **US1** scenario 3.
- **US3**: After **US2** types stable (recommended); depends on **ui-spec** validation.
- **US3b**: After **US3** baseline renderer.
- **US4**: After public **ui-spec** builder API is stable (**US2**).
- **US5**: After **quickstart** can name real paths (**US3**/**demos** wiring optional but ideal).
- **US7**: After Foundational; **independent** of **US4**/**US5**; delivers demo API JSON for **US6**.
- **US6**: After **US3** (renderer in **demos**); **US7** required for real fetch (or defer **T059** until **T052**).

### Parallel opportunities

- **Phase 1**: T003, T004, T006 in parallel after T001–T002 planning.
- **Phase 2**: T009 in parallel with T007–T008.
- **US1**: T013–T014 parallel; T015–T017 sequential recommended after T010–T011.
- **US2**: T020 parallel with parts of T021; T019 parallel after T022; **T024** after T021–T023.
- **US3**: T025–T026 parallel; T027–T028 sequential; **T030** after renderer ready.
- **US3b**: T031–T032 parallel.
- **US4**: T036–T038 parallel.
- **Phase 11 (prior)**: T044–T047 parallel after functional merge (before **T048** ESLint).
- **US7**: T050–T051 parallel after **T049**; **T053** parallel with **T052** when CORS URL is known.
- **US6**: T056 parallel with **T055** after **T054** plan; **T058** parallel after **T055**–**T057**.

---

## Parallel example: User Story 3

```text
# Run in parallel after T027–T028 land:
Task T025: Vitest unsupported-kind in projects/ngx-smz-ui-render/src/lib/catalog/unsupported-kind.spec.ts
Task T026: Vitest spec-replace in projects/ngx-smz-ui-render/src/lib/renderer/spec-replace.spec.ts
```

---

## Parallel example: User Story 4

```text
# Run in parallel:
Task T036: Cursor spec-generation skill under projects/ngx-smz-ui-spec/docs/references/skills/spec-generation/
Task T037: Cursor builder-code skill under projects/ngx-smz-ui-spec/docs/references/skills/builder-code/
Task T038: Copilot instructions under .github/
```

---

## Parallel example: User Story 7

```text
# After T049 scaffold:
Task T050: GET suppliers-list-spec in demo/ui-spec-demo-api/
Task T051: GET suppliers-create-form-spec in demo/ui-spec-demo-api/
```

---

## Parallel example: User Story 6

```text
# After TabView shell (T055):
Task T056: PrimeNG imports in ui-spec-ui-render-demo.component.ts
Task T058: Styles in ui-spec-ui-render-demo.component.scss
Task T054: Playwright tab smoke in e2e/ (can run alongside component edits if file paths differ)
```

---

## Implementation strategy

### MVP first (minimum shippable slice)

1. Complete **Phase 1** and **Phase 2**.
2. Complete **Phase 3 (US1)** for playground JSON + structured errors + single renderer input.
3. Complete **Phase 4 (US2)** to satisfy **FR-002**/**FR-013** and **US1** scenario 3 (JSON vs `Build()` indistinguishable).
4. **Stop and validate**: Run Vitest suites T013–T014, T019; manual checklist **SC-001** from `spec.md`.

### Incremental delivery

1. **US3** + matrix updates: SMZ rendering and explicit unsupported failures.
2. **US3b**: Production bindings/actions and host docs.
3. **US4** + **US5**: Skills and consumer workflow documentation.
4. **Phase 11 (T042–T048)**: Migration, CI, changelog, roadmap notes.
5. **Phase 9–10 (T049–T059)**: Demo API (**US7**) then TabView + fetch (**US6**); **Phase 11 (T060–T063)** docs/CI/eslint.

### Parallel team strategy

- Developer A: **US2** (ui-spec types + builders) after Foundational.
- Developer B: **US3** (catalog + renderer) after Foundational and initial **ui-spec** types land.
- Developer C: **US4** skills after **US2** `public-api.ts` stabilizes.
- Converge on **US3b** and **Phase 11** E2E/CI.
- **US7** / **US6**: One developer can own **T049**–**T059** sequentially; **T050**/**T051** parallelizable after scaffold.

### Suggested MVP scope (increment)

Per `spec.md`, the **minimum shippable library MVP** remains **US1**–**US3b** (Phases 3–6). **US7** + **US6** (Phases 9–10) are the **demonstration increment** for **FR-022**–**FR-024** and can ship after P1 work without blocking core protocol delivery.

---

## Task summary

| Metric | Value |
|--------|------:|
| **Total tasks** | 63 |
| **Complete (T001–T059)** | 59 |
| **Open (T060–T063)** | 4 |
| **Phase 1** | 6 |
| **Phase 2** | 6 |
| **US1** | 6 (incl. 2 test tasks) |
| **US2** | 6 (incl. 2 test tasks) |
| **US3** | 6 (incl. 2 test tasks; incl. **T030** demos parity) |
| **US3b** | 5 (incl. 2 test tasks) |
| **US4** | 4 |
| **US5** | 2 |
| **US7** | 5 (complete) |
| **US6** | 6 (incl. 1 Playwright task) (complete) |
| **Polish** | 7 (T042–T048) + 4 (T060–T063 open) |

### Task count per user story (implementation + tests)

| Story | Tasks |
|-------|------:|
| US1 | 6 |
| US2 | 6 |
| US3 | 6 |
| US3b | 5 |
| US4 | 4 |
| US5 | 2 |
| US7 | 5 |
| US6 | 6 |

### Format validation

- All **63** tasks use the checklist format `- [ ]` / `- [X]` with **sequential IDs T001–T063**.
- **[P]** only appears where tasks are parallel-safe.
- **[US#]**, **[US3b]**, **[US6]**, **[US7]** appear on every user-story phase task; omitted only on Setup, Foundational, and Polish-only tasks (**T060**–**T062** have no story label—**T063** has no story label as ESLint gate).
- Each task includes at least one **concrete file path** under `F:\Repositories\Lib\ng-smz\`.

---

## Notes

- Prefer **TDD** where noted: add failing Vitest tests before implementation when practical.
- **demos** routes and exact Playwright file names may be created in **US3** (**T030**) / **US3b**; adjust **T032** / **T043** paths if the repo uses different **e2e** filenames. **T054** should align with the Playwright layout chosen in **T032**.
- **Core** changes: avoid unless necessary (**A-006**); use `core-capability-gap-log.md` first.
- **T030** delivered side-by-side **demos**; **T055**–**T059** refactor that page to **TabView** (**FR-022**).
