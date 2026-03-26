# Implementation Plan: JSON-Render product stack (ui-spec + ui-render)

**Branch**: `230-ui-spec-ui-render` | **Date**: 2026-03-26 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/230-ui-spec-ui-render/spec.md`

**Note**: This file is produced by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Evolve **`@ngx-smz/json-render`** MVP into a production-ready split: **`@ngx-smz/ui-spec`** holds **generic** json-render **contracts**, **validation**, and **fluent builders** whose **`Build()`** yields a **reactive** specification value; **`@ngx-smz/ui-render`** depends on **`@ngx-smz/core`** and **`@ngx-smz/ui-spec`** and maps protocol nodes to the **SMZ catalog**, with **one** interchangeably input path for JSON and builder output (**FR-011**). Deliver **Cursor** and **GitHub Copilot** skills (spec + builder), maintain a **protocol coverage matrix** and **core capability gap log**, and achieve **demonstrable parity** between playground-style and builder-generated samples (**FR-009**).

**Update (2026-03-26)**: The **ui-spec-ui-render** **demos** page MUST use **PrimeNG TabView** with **three** tabs—**static JSON (asset)**, **fluent builder**, **HTTP-fetched spec**—each with a **dedicated** renderer preview (**FR-022**). The **API** tab starts with **no** spec until the user **fetches** (**FR-023**). The repository MUST add a **minimal .NET 10** HTTP API (**no authentication**) exposing **two** JSON endpoints that return UI specifications: **supplier list** (icons + colored tags) and **create supplier** form (**FR-024**). Technical detail for libraries remains in `research.md`; demo API contract is in `contracts/demo-api-contract.md`.

## Technical Context

**Language/Version**: TypeScript (ES2022), Angular **^21.1.3** (workspace); **C#** with **.NET 10** (`net10.0`) for the **demo-only** HTTP API (**FR-024**)

**Primary Dependencies**: Angular (`@angular/core`, forms, platform-browser), **PrimeNG** (**TabView**—demos), **`@ngx-smz/core`** for **ui-render**; **no** `@ngx-smz/*` dependencies for **ui-spec** beyond peer/runtime policy (**FR-004**); **@ngxs/store** where NGXS integration matches **`@ngx-smz/core`** patterns (**FR-015**); **ng-packagr** for libraries; **ASP.NET Core** minimal hosting for demo API

**Storage**: N/A for core product (in-memory spec values). Demo API: **no** required persistence (**A-010**); responses are **generated** or **embedded** JSON specs in code.

**Testing**: **Vitest** for unit tests; **Playwright** for E2E when user-facing flows are validated (e.g. **demos**). Demo API: **manual** or **lightweight** HTTP contract tests optional (not merge-blocking unless adopted in CI).

**Target Platform**: Angular libraries and **demos** in modern browsers; demo API on **localhost** for development.

**Project Type**: Angular **workspace libraries** (path-mapped `dist/` outputs per root `tsconfig.json`) **plus** a **small standalone** .NET **web** project at an agreed repo path (see **Project Structure**).

**Performance Goals**: **Qualitative** responsiveness for typical matrix-supported screens (**FR-020**); **numeric** budgets in benchmarks—not hard caps in `spec.md`. Demo API: trivial traffic; no SLA.

**Constraints**: **ui-spec** public API uses **json-render vocabulary** only (**FR-004**); **ui-render** fails **explicitly** for unsupported matrix rows (**FR-006**, **FR-014**); **streaming** of incomplete specs not in core contract (**A-005**); trusted dev-time specs—no mandatory extra sanitization in **ui-render** (**FR-017**); demo API **no** auth (**A-010**); **demos** must enable **CORS** for browser calls to the demo API origin or use a **dev proxy**—document in `quickstart.md`

**Scale/Scope**: **100%** normative protocol modeled in **ui-spec** types + builders (**FR-013**); **ui-render** may ship incrementally per **coverage matrix** (**A-003**). Demo: **three** tab previews + **two** GET (or GET-style) endpoints.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Align with `.specify/memory/constitution.md` (ng-smz **v2.1.0**) and **`spec.md` §Engineering alignment** (extends the same discipline to **`@ngx-smz/ui-spec`** and **`@ngx-smz/ui-render`**).

**Pre-design gates**:

- **Library-first**: Changes affecting **`@ngx-smz/core`**, **`@ngx-smz/layout`**, **`@ngx-smz/json-render`**, and **`@ngx-smz/ui-spec`** / **`@ngx-smz/ui-render`** MUST meet correctness, API clarity, and consumer validation (e.g. **demos**) when behavior or public API changes. Prefer minimal **`core`** churn (**A-006**); log gaps in **core capability gap log** (**FR-016**).
- **ESLint**: Zero warnings/errors on affected TypeScript; no rule relaxations.
- **TypeScript style**: Explicit visibility, explicit return types, braced conditionals, minimal public API, comments only where non-obvious.
- **Docs**: Public API changes have concise human-readable documentation (JSDoc or repo convention).
- **Tests**: Vitest (unit); Playwright (E2E) for applicable user journeys. **Demos** TabView/API flows: add or extend E2E when the API tab is testable (mock server, or document **local-only** skip if no CI API).
- **CHANGELOG**: User-visible changes to published packages recorded in root **`CHANGELOG.md`**. Include **ui-spec** / **ui-render** when they ship publicly.
- **CI / path mappings**: Adding **demos** dependencies on new path-mapped builds MUST update **`.github/workflows/e2e-demos.yml`** build order and `paths:` filters (**Principle XI**). **.NET demo API**: if CI must build it, add **`dotnet build`** (and `paths:`) explicitly; if **local-only**, document and keep CI unchanged.
- **Commits**: Regular commits per successful stage or task group (**Principle IX**).

**Gate evaluation**: **PASS**. No **NEEDS CLARIFICATION** in Technical Context; `research.md` includes 2026-03-26 decisions for TabView + demo API.

**Post-Phase 1 re-check**: `research.md`, `data-model.md`, `contracts/` (including **demo-api-contract.md**), and `quickstart.md` updated for demo TabView + .NET API; constitution gates remain satisfied pending implementation PRs.

## Project Structure

### Documentation (this feature)

```text
specs/230-ui-spec-ui-render/
├── plan.md              # This file (/speckit.plan)
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/           # Phase 1
│   ├── README.md
│   ├── ui-spec-protocol.md
│   ├── renderer-host-channel.md
│   └── demo-api-contract.md
└── tasks.md             # Phase 2 (/speckit.tasks — not created by /speckit.plan)
```

### Source Code (repository root)

```text
projects/
├── ngx-smz-ui/                 # @ngx-smz/core
├── ngx-smz-ui-layout/          # @ngx-smz/layout
├── ngx-smz-json-render/        # MVP; refactor / split per A-002
├── ngx-smz-ui-spec/            # @ngx-smz/ui-spec
├── ngx-smz-ui-render/          # @ngx-smz/ui-render
├── demos/                      # Consumer validation, E2E — ui-spec-ui-render page + TabView
├── playground/
└── docs/

demo/                           # NEW — minimal .NET 10 demo HTTP API (FR-024); path TBD in implementation
└── ui-spec-demo-api/           # e.g. WebApplication-style project serving two JSON spec endpoints

e2e/                            # Playwright
.github/workflows/e2e-demos.yml # Build order + paths for path-mapped libs
```

**Structure Decision**: Angular library projects remain under **`projects/`**. The **.NET 10** demo API lives under **`demo/ui-spec-demo-api/`** (or equivalent single folder name) at repository root so it is **not** confused with **`ng generate`** libraries. **demos** imports **PrimeNG** (already used in workspace) and refactors **`ui-spec-ui-render`** from two columns to **TabView** with three panels. **Build order** for Angular: **core** → **ui-spec** → **ui-render** → apps; **dotnet** project builds independently.

## Complexity Tracking

> **Governance note**: Constitution **Principle I** names three published libraries; this feature adds **`@ngx-smz/ui-spec`** and **`@ngx-smz/ui-render`** as primary deliverables per **`spec.md`**. Engineering alignment applies the same quality rules.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| **Second runtime (.NET)** in repo | **FR-024** requires a **minimal .NET 10** HTTP service **in this repository** for demo specs | Serving both endpoint payloads **only** from Angular static assets (rejected: does not satisfy **FR-024** / User Story 7) |

## Phases 0–1 outputs (this command)

| Artifact | Path |
|----------|------|
| Research | `specs/230-ui-spec-ui-render/research.md` |
| Data model | `specs/230-ui-spec-ui-render/data-model.md` |
| Contracts | `specs/230-ui-spec-ui-render/contracts/*` |
| Quickstart | `specs/230-ui-spec-ui-render/quickstart.md` |

## Next step (Phase 2)

Task breakdown and checklist generation: **`/speckit.tasks`** and **`/speckit.checklist`** per command handoffs; produces **`tasks.md`** (not part of this plan command).
