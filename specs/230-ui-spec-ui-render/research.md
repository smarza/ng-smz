# Research: JSON-Render product stack (ui-spec + ui-spec-host + ui-spec-render)

**Branch**: `230-ui-spec-ui-render` | **Spec**: `spec.md`

Consolidated decisions for the implementation plan. Each item resolved a design choice for **`@ngx-smz/ui-spec`**, **`@ngx-smz/ui-spec-host`**, and **`@ngx-smz/ui-spec-render`** (target names; legacy **`ui-render`** / **`json-render`** per **A-011**).

---

## 1. Workspace package layout and names

**Decision**: Library projects **`ngx-smz-ui-spec`** and **`ngx-smz-ui-spec-host`** (host) plus **`ngx-smz-ui-spec-render`** (render engine), published as **`@ngx-smz/ui-spec`**, **`@ngx-smz/ui-spec-host`** (target; today **`@ngx-smz/ui-spec-host`**), and **`@ngx-smz/ui-spec-render`** (target; today **`@ngx-smz/ui-spec-render`**), following ng-packagr and `dist/` path patterns.

**Rationale**: Matches the feature spec and workspace conventions. Build DAG: **core** → **ui-spec** (no SMZ deps) → **ui-spec-render** → **ui-spec-host** (depends on core + ui-spec + ui-spec-render).

**Alternatives considered**: Single combined package (rejected: violates separation of schema vs catalog and **FR-004**/**FR-005**); monorepo package names without `ngx-` prefix (rejected: inconsistent with existing projects).

---

## 2. Reactive `Build()` output

**Decision**: Define builder output as a **read-only spec value** that integrates with Angular’s **signal-based** change tracking: builders compose **signals** (or computed values) such that `Build()` returns a **`Signal<UiSpecification>`** (or an equivalent documented reactive primitive) suitable for fine-grained updates when inputs change, consistent with Angular 21 patterns.

**Rationale**: The spec requires reactive behavior for consumers relying on fine-grained UI updates (**FR-002**, **FR-013**). Signals align with current Angular direction and avoid forcing RxJS-only apps for static one-shot specs (hosts can unwrap once if needed).

**Alternatives considered**: Plain immutable object only (rejected: weaker story for reactive rebuilds); `Observable<UiSpecification>` as primary (rejected as default: heavier for simple cases; may still appear at host boundary if needed).

---

## 3. Validation: where it lives

**Decision**: **`@ngx-smz/ui-spec`** owns **canonical TypeScript types and runtime validation** (or schema validation) for the **full** normative protocol in `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`. **`@ngx-smz/ui-spec-host`** consumes that validation before rendering and maps failures to the **structured host channel** (**FR-010**); **`@ngx-smz/ui-spec-render`** participates in tree-level behavior.

**Rationale**: Single source of truth prevents JSON vs builder drift (**FR-003**, **FR-011**). The existing MVP `validate-spec` in `ngx-smz-ui-spec-render` informs behavior but **ui-spec** must model **100%** of the documented protocol, including playground-shaped documents (**FR-006**, **FR-009**).

**Alternatives considered**: Validation only in renderer (rejected: duplicates protocol knowledge); JSON Schema only without TS types (rejected: poor DX for builders and AI skills).

---

## 4. Relationship to `@ngx-smz/ui-spec-render` MVP

**Decision**: Treat **`@ngx-smz/ui-spec-render`** as **refactor/split/substrate** per **A-002**: migrate protocol types and builders toward **`ui-spec`**, move SMZ-specific rendering and catalog mapping toward **`ui-render`**, and publish **migration notes** for any breaking public API changes. Until cutover is complete, coordinate path mappings and CI build order so **demos** and E2E keep building all imported `dist/` libraries.

**Rationale**: Spec explicitly allows superseding the MVP shape while preserving demonstrable parity (**FR-009**).

**Alternatives considered**: Leave MVP untouched and duplicate types (rejected: drift risk); delete MVP in one step (rejected: needs phased migration and tests).

---

## 5. Host integration (NGXS / core patterns)

**Decision**: **`ui-spec-host`** documents a **single host integration model**: explicit inputs for **state** (e.g. store slice or signal-backed context), **action dispatch** (aligned with **`@ngx-smz/core`** and NGXS where used), and **structured outputs** (submit, navigation, validation). Reference flows in **`demo/ui-spec-demo`** prove bindings and actions for matrix-**supported** features (**FR-015**, User Story 3b).

**Rationale**: Avoids per-screen ad hoc glue called out in the spec.

**Alternatives considered**: Fully implicit global injection only (rejected: hard to test and document); renderer-owned store (rejected: conflicts with host ownership of app state).

---

## 6. Skills packaging (Cursor vs GitHub Copilot)

**Decision**: Ship **parallel** artifacts: **Cursor** skills under the repo’s established SKILL layout (e.g. `.cursor/skills` or `projects/*/docs/references/skills` per existing patterns), and **Copilot**-compatible instructions (e.g. `.github/instructions` or documented prompt files) using **the same protocol rules and vocabulary** (**FR-007**). Platform packaging differences only where the product requires it.

**Rationale**: Meets **FR-007**–**FR-008** and User Story 4.

**Alternatives considered**: Cursor-only (rejected by spec); one generic markdown file for all tools (rejected: weaker fit for each host’s mechanism).

---

## 7. CI and path mappings for new libraries

**Decision**: When **`demo/ui-spec-demo`** or **`projects/demos`** imports path-mapped packages, extend **`.github/workflows/e2e-demos.yml`** (and root `tsconfig` paths) with **`ng build`** steps in **dependency order** and extend `paths:` filters—per Constitution **Principle XI** and **FR-031**.

**Rationale**: Fresh CI has no `dist/` until libraries build; omissions cause red E2E.

**Alternatives considered**: Rely on manual local builds (rejected: not merge-safe).

---

## 8. Performance and observability (planning only)

**Decision**: **Qualitative** UX bar in the spec (**FR-020**); define **numeric** thresholds (node counts, ms budgets) in this plan’s maintenance section and in CI benchmarks, not in `spec.md`. **No mandatory observability API** in v1 (**FR-021**); track optional hooks on roadmap (**A-009**).

**Rationale**: Matches clarifications session and keeps the spec stable.

**Alternatives considered**: Hard caps in spec (rejected by stakeholder clarification).

---

## 9. Demos layout: PrimeNG TabView and API tab (2026-03-26)

**Decision**: Refactor the **`ui-spec-ui-render`** demo page (in **`demo/ui-spec-demo`**, and remove duplicate legacy layout if **`projects/demos`** still held a copy) to use **PrimeNG `TabView`** with **three** tabs: (1) **static JSON** from **`/assets/...`** (existing playground-style asset path, unchanged in spirit); (2) **fluent `Build()`** output (existing builder reference); (3) **API**—same **`ngx-smz-ui-declarative-renderer`** shell per tab, **no** `[spec]` bound until the user clicks **fetch**; then **`HttpClient`** (or equivalent) loads the response JSON into the renderer. Tab **3** shows **user-visible errors** when the service is down or validation fails (**spec** edge cases).

**Rationale**: Meets **FR-022**, **FR-023**, **User Story 6**, and **SC-009**; replaces the two-column layout with a scannable tabbed UX.

**Alternatives considered**: Keep two columns + third stack below (rejected: not **FR-022**); single renderer with dropdown source (rejected: weaker parity story per tab).

---

## 10. Demo HTTP service: .NET 10 minimal API (2026-03-26)

**Decision**: Add a **minimal ASP.NET Core** project targeting **.NET 10** (`net10.0`) under a dedicated root folder (e.g. **`demo/ui-spec-demo-api`**), **no authentication**, **two** routes returning **`application/json`** bodies that are **complete** json-render **UI specification** documents: **GET** (or documented verb) **`/api/demo/suppliers-list-spec`** → card with **supplier list**, **icons**, and **colored tags**; **`/api/demo/suppliers-create-form-spec`** → card with **create supplier** **form** (pretend submit). Implement responses as **C# static literals**, **embedded resources**, or small builder functions—**no** database.

**Rationale**: Satisfies **FR-024**, **User Story 7**, **A-010**; keeps demo backend tiny and local.

**Alternatives considered**: Node/Express (rejected: spec names **.NET 10**); Angular `HttpClient`-only with inline JSON (rejected: **FR-024**).

**Integration**: Enable **CORS** for **`http://localhost:4105`** (demos dev port) or document **Angular `proxy.conf`** to same-origin **`/api`**—see **`quickstart.md`**. Default Kestrel URL (e.g. **`http://localhost:5xxx`**) documented next to **demos** URL.

---

## 11. Target package names: ui-spec-host and ui-spec-render (2026-03-26)

**Decision**: Publish **`@ngx-smz/ui-spec-host`** (host integration; replaces working name **`@ngx-smz/ui-spec-host`**) and **`@ngx-smz/ui-spec-render`** (tree + catalog; replaces working name **`@ngx-smz/ui-spec-render`**). Workspace folders may remain `ngx-smz-ui-spec-host` / `ngx-smz-ui-spec-render` until a coordinated rename (**A-011**).

**Rationale**: Names align with responsibility (host vs render engine) and with **ui-spec** family; spec **FR-005**, **FR-025**–**FR-027**, **A-011**.

**Alternatives considered**: Keep **json-render** forever (rejected: ambiguous vs upstream json-render ecosystem).

---

## 12. Single generic specification model (2026-03-26)

**Decision**: **No** mandatory second interchange document using SMZ-only node types (e.g. `smz.form`) between authoring and rendering. **`@ngx-smz/ui-spec-render`** maps **generic** protocol kinds to **`@ngx-smz/core`** components **directly** (**FR-026**). Internal helpers/private types are allowed; **FR-025** forbids requiring a parallel SMZ-vocabulary spec as the **only** path to render.

**Rationale**: Reduces conversion bugs and duplicate mental models (**spec.md** architecture update).

**Alternatives considered**: Keep **convertValidatedUiSpecificationToSmzJsonRenderSpec** as mandatory forever (rejected by **FR-026** once direct mapping lands).

---

## 13. Workspace integration: demos, scripts, VS Code, CI (2026-03-26)

**Decision**: **`demo/ui-spec-demo`** is the **only** Angular app that demonstrates the full stack; **remove** the **`/json-render`** route and **`JsonRenderDemoComponent`** (**FR-027**). **Delete or merge** Playwright specs that only target that route (**FR-028**). Rename **`package.json`** scripts and **`.vscode/tasks.json`** labels to **`ui-spec-host`** / **`ui-spec-render`** when **`angular.json`** project keys match (**FR-029**–**FR-030**). Update **`.github/workflows/e2e-demos.yml`** `paths` and **`ng build`** lines (**FR-031**). Root **`tsconfig.json`** **`paths`** follow **`dist/`** outputs (**FR-032**).

**Rationale**: Spec **Workspace integration** section and **SC-011**.

**Alternatives considered**: Keep standalone json-render demo for debugging (rejected: **FR-027**).
