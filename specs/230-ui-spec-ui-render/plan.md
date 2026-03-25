# Implementation Plan: JSON-Render product stack (ui-spec + ui-render)

**Branch**: `230-ui-spec-ui-render` | **Date**: 2026-03-25 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/230-ui-spec-ui-render/spec.md`

**Note**: This file is produced by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Evolve **`@ngx-smz/json-render`** MVP into a production-ready split: **`@ngx-smz/ui-spec`** holds **generic** json-render **contracts**, **validation**, and **fluent builders** whose **`Build()`** yields a **reactive** specification value; **`@ngx-smz/ui-render`** depends on **`@ngx-smz/core`** and **`@ngx-smz/ui-spec`** and maps protocol nodes to the **SMZ catalog**, with **one** interchangeably input path for JSON and builder output (**FR-011**). Deliver **Cursor** and **GitHub Copilot** skills (spec + builder), maintain a **protocol coverage matrix** and **core capability gap log**, and achieve **demonstrable parity** between playground-style and builder-generated samples (**FR-009**). Technical approach is summarized in `research.md` (package layout, reactive `Build()`, validation ownership, migration from MVP, host integration, CI path mappings).

## Technical Context

**Language/Version**: TypeScript (ES2022), Angular **^21.1.3** (workspace)

**Primary Dependencies**: Angular (`@angular/core`, forms, platform-browser), **`@ngx-smz/core`** for **ui-render**; **no** `@ngx-smz/*` dependencies for **ui-spec** beyond peer/runtime policy (**FR-004**); **@ngxs/store** where NGXS integration matches **`@ngx-smz/core`** patterns (**FR-015**); **ng-packagr** for libraries

**Storage**: N/A (in-memory spec values; optional persisted JSON is host concern)

**Testing**: **Vitest** for unit tests (pattern: `projects/ngx-smz-json-render`); **Playwright** for E2E when user-facing flows are validated (e.g. **demos**)

**Target Platform**: Angular libraries; consumers run in modern browsers

**Project Type**: Angular **workspace libraries** (path-mapped `dist/` outputs per root `tsconfig.json`)

**Performance Goals**: **Qualitative** responsiveness for typical matrix-supported screens (**FR-020**); **numeric** budgets and CI benchmarks maintained in implementation work and benchmarks—not hard caps in `spec.md`

**Constraints**: **ui-spec** public API uses **json-render vocabulary** only (**FR-004**); **ui-render** fails **explicitly** for unsupported matrix rows (**FR-006**, **FR-014**); **streaming** of incomplete specs not in core contract (**A-005**); trusted dev-time specs—no mandatory extra sanitization in **ui-render** (**FR-017**)

**Scale/Scope**: **100%** normative protocol modeled in **ui-spec** types + builders (**FR-013**); **ui-render** may ship incrementally per **coverage matrix** (**A-003**)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Align with `.specify/memory/constitution.md` (ng-smz **v2.1.0**) and **`spec.md` §Engineering alignment** (extends the same discipline to **`@ngx-smz/ui-spec`** and **`@ngx-smz/ui-render`**).

**Pre-design gates**:

- **Library-first**: Changes affecting **`@ngx-smz/core`**, **`@ngx-smz/layout`**, **`@ngx-smz/json-render`**, and **new** **`@ngx-smz/ui-spec`** / **`@ngx-smz/ui-render`** MUST meet correctness, API clarity, and consumer validation (e.g. **demos**) when behavior or public API changes. Prefer minimal **`core`** churn (**A-006**); log gaps in **core capability gap log** (**FR-016**).
- **ESLint**: Zero warnings/errors on affected TypeScript; no rule relaxations.
- **TypeScript style**: Explicit visibility, explicit return types, braced conditionals, minimal public API, comments only where non-obvious.
- **Docs**: Public API changes have concise human-readable documentation (JSDoc or repo convention).
- **Tests**: Vitest (unit); Playwright (E2E) for applicable user journeys.
- **CHANGELOG**: User-visible changes to published packages recorded in root **`CHANGELOG.md`**. Include **ui-spec** / **ui-render** when they ship publicly (per spec engineering alignment; constitution **VIII** names core/layout/json-render—treat new packages with the **same** changelog discipline).
- **CI / path mappings**: Adding **demos** (or E2E) dependencies on new path-mapped builds MUST update **`.github/workflows/e2e-demos.yml`** build order and `paths:` filters (**Principle XI**).
- **Commits**: Regular commits per successful stage or task group (**Principle IX**).

**Gate evaluation**: No unjustified violations. Feature spec clarifications resolved (session 2026-03-25); no **NEEDS CLARIFICATION** items remain in Technical Context after `research.md`.

**Post-Phase 1 re-check**: `research.md`, `data-model.md`, `contracts/`, and `quickstart.md` complete; protocol interchangeability and host channel documented; constitution gates remain satisfied pending actual implementation PRs.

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
│   └── renderer-host-channel.md
└── tasks.md             # Phase 2 (/speckit.tasks — not created by /speckit.plan)
```

### Source Code (repository root)

```text
projects/
├── ngx-smz-ui/                 # @ngx-smz/core
├── ngx-smz-ui-layout/          # @ngx-smz/layout
├── ngx-smz-json-render/        # MVP; refactor / split per A-002
├── ngx-smz-ui-spec/            # NEW — @ngx-smz/ui-spec (to be added)
├── ngx-smz-ui-render/          # NEW — @ngx-smz/ui-render (to be added)
├── demos/                      # Consumer validation, E2E
├── playground/                 # Optional; per validation scope
└── docs/

e2e/                            # Playwright
.github/workflows/e2e-demos.yml # Build order + paths for path-mapped libs
```

**Structure Decision**: New Angular library projects live under **`projects/`** with **`ng-package`** and **`angular.json`** entries; root **`tsconfig.json`** gains path mappings for **`dist/ngx-smz-ui-spec`** and **`dist/ngx-smz-ui-render`** when added. **Build order**: **core** → **ui-spec** → **ui-render** → (as needed) **json-render** and apps. Skills and Copilot artifacts live alongside existing repo patterns (e.g. `.cursor` / `docs/references/skills` / `.github` per **FR-007**).

## Complexity Tracking

> **Governance note (not a merge-blocking exception)**: Constitution **Principle I** currently names three published libraries; this feature adds **`@ngx-smz/ui-spec`** and **`@ngx-smz/ui-render`** as primary deliverables per **`spec.md`**. Engineering alignment already applies the same quality rules; a future **constitution MINOR** amendment may add these names to Principle I for symmetry.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Phases 0–1 outputs (this command)

| Artifact | Path |
|----------|------|
| Research | `specs/230-ui-spec-ui-render/research.md` |
| Data model | `specs/230-ui-spec-ui-render/data-model.md` |
| Contracts | `specs/230-ui-spec-ui-render/contracts/*` |
| Quickstart | `specs/230-ui-spec-ui-render/quickstart.md` |

## Next step (Phase 2)

Task breakdown and checklist generation: **`/speckit.tasks`** and **`/speckit.checklist`** per command handoffs; produces **`tasks.md`** (not part of this plan command).
