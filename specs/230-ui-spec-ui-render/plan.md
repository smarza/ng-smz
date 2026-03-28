# Implementation Plan: JSON-Render product stack (ui-spec + ui-spec-host + ui-spec-render)

**Branch**: `230-ui-spec-ui-render` | **Date**: 2026-03-26 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `F:\Repositories\Lib\ng-smz\specs\230-ui-spec-ui-render\spec.md`

**Note**: Filled by `/speckit.plan`. Execution workflow: `.specify/templates/plan-template.md`.

## Summary

Deliver a **production-ready** declarative UI stack for the SMZ workspace: **`@ngx-smz/ui-spec`** (full protocol contracts + fluent builders + validation), **`@ngx-smz/ui-spec-render`** (tree rendering + direct generic-kind → SMZ catalog), and **`@ngx-smz/ui-spec-host`** (canonical spec input, structured host outcomes, bindings, delegation to render). **One** generic protocol document is canonical end to end (**FR-025**, **FR-026**). **Evolve** the existing **`@ngx-smz/ui-spec-render`** / **`@ngx-smz/ui-spec-host`** codepaths via rename/refactor per **A-002** and **A-011**. **Demos**: **`demo/ui-spec-demo`** (port **4106**) is the **only** integrated demo app for this feature; **remove** the standalone **`/json-render`** demo route (**FR-027**–**FR-032**, **SC-011**). **Supporting artifacts**: protocol coverage matrix, core capability gap log, Cursor + Copilot skills, **.NET 10** demo API, **PrimeNG** tabbed demo (**FR-022**–**FR-024**). **CI**: extend **`.github/workflows/e2e-demos.yml`** for renamed projects and path filters (**Principle XI**).

## Technical Context

**Language/Version**: TypeScript ~5.9, Angular ^21.1  

**Primary Dependencies**: `@ngx-smz/core`, `@angular/forms`, `@ngx-smz/ui-spec` (no other `@ngx-smz/*` on ui-spec); host/render packages peer the above plus each other per spec; PrimeNG in demos; .NET 10 / ASP.NET Core for demo API  

**Storage**: N/A (declarative specs in memory/JSON; demo API returns static or embedded JSON only—**A-010**)  

**Testing**: Vitest (unit tests for libraries per constitution); Karma where legacy Angular test targets remain; Playwright E2E (`e2e/`) for merge-blocking demo flows  

**Target Platform**: Browsers (Chromium in CI); Angular library packages built to `dist/` for path-mapped consumption  

**Project Type**: Nx-style Angular monorepo—multiple publishable libraries + demo apps + minimal HTTP demo service  

**Performance Goals**: Qualitative responsiveness for typical screens (**FR-020**); numeric budgets in benchmarks / technical follow-up, not hard-capped in spec  

**Constraints**: ESLint zero warnings; explicit TS style per constitution; no misleading partial UI for unsupported matrix rows (**FR-014**); trusted dev-time specs default (**FR-017**)  

**Scale/Scope**: Full normative protocol modeled in **ui-spec** (**FR-013**); renderer/host may ship matrix capabilities incrementally (**FR-012**); constitution amendment or A-011 tracks package rename from **json-render** / **ui-render**

## Constitution Check

*GATE: Passed for Phase 0. Re-checked after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|--------|
| **I Library-first** | **Pass** | Changes touch **ui-spec**, **json-render**/**ui-spec-render**, **ui-render**/**ui-spec-host**, **core** (discouraged unless logged—**A-006**). Validate via **`demo/ui-spec-demo`** and **`projects/demos`** (forms E2E) as applicable. |
| **II ESLint** | **Pass** | Zero warnings on affected TS. |
| **III TypeScript style** | **Pass** | Explicit modifiers, return types, braced conditionals. |
| **IV Docs** | **Pass** | Public API JSDoc for new/changed exports. |
| **V Tests** | **Pass** | Vitest for new library tests; Playwright for user-facing demo flows; update/remove **json-render-only** E2E per **FR-028**. |
| **VI Public API stability** | **Pass** | Breaking renames documented in CHANGELOG (**A-011**). |
| **VIII Changelog** | **Pass** | User-visible deltas for **core**, **layout**, and packages replacing **json-render** / **ui-render** naming. |
| **XI CI path mappings** | **Pass** | **`e2e-demos.yml`** must build all libraries **`ui-spec-demo`** imports, in order; **`paths:`** filters updated when folders rename (**FR-031**). |

**Follow-up**: Amend **`.specify/memory/constitution.md`** to list **`@ngx-smz/ui-spec-host`** and **`@ngx-smz/ui-spec-render`** when published names and folders stabilize (currently still lists **json-render**).

## Complexity Tracking

> No constitution violations requiring justification. Rename/split increases surface area but is **required by spec** (**FR-025**–**FR-032**, **A-002**).

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Project Structure

### Documentation (this feature)

```text
specs/230-ui-spec-ui-render/
├── plan.md                 # This file
├── research.md             # Phase 0
├── data-model.md           # Phase 1 (entities)
├── quickstart.md           # Phase 1 (developer workflow)
├── contracts/              # Phase 1
│   ├── README.md
│   ├── ui-spec-protocol.md
│   ├── renderer-host-channel.md
│   ├── demo-api-contract.md
│   └── workspace-integration.md
├── protocol-coverage-matrix.md
├── core-capability-gap-log.md
├── spec.md
├── checklists/
└── tasks.md                # /speckit.tasks (not produced by this command)
```

### Source Code (repository root)

```text
projects/ngx-smz-ui/                    # @ngx-smz/core
projects/ngx-smz-ui-layout/             # @ngx-smz/layout
projects/ngx-smz-ui-spec-render/           # → target: @ngx-smz/ui-spec-render (rename per A-011)
projects/ngx-smz-ui-spec/               # @ngx-smz/ui-spec
projects/ngx-smz-ui-spec-host/             # → target: @ngx-smz/ui-spec-host (rename per A-011)
projects/demos/                         # Forms E2E; may drop unused json-render eslint path (FR-032)
demo/ui-spec-demo/                      # Primary ui-spec + host + render demo (port 4106)
demo/ui-spec-demo-api/                  # .NET 10 demo HTTP API (FR-024)
e2e/                                    # Playwright; ui-spec-ui-render specs; remove json-render-only routes tests (FR-028)
.github/workflows/e2e-demos.yml        # CI builds + E2E
.vscode/tasks.json                      # Run Ui Spec Demo compound task
package.json                            # Scripts: build-watch, test, lint
tsconfig.json                           # paths → dist/
angular.json                            # ng build project names
```

**Structure Decision**: Monorepo layout above; **no** second standalone “json-render-only” demo app—only **`demo/ui-spec-demo`** showcases the stack after **FR-027**.

---

## Phase 0: Research

**Output**: [research.md](./research.md)

**Status**: Consolidated. Key decisions include: package layering (**ui-spec** → **ui-spec-render** + **ui-spec-host**), reactive **Build()**, validation ownership in **ui-spec**, MVP migration (**A-002**), host integration patterns, skills packaging, CI path mappings, TabView demo layout, .NET demo API. **Updated 2026-03-26**: target npm names **ui-spec-host** / **ui-spec-render**, single generic spec (**FR-025**/**FR-026**), workspace integration (remove json-render-only demo, scripts, VS Code tasks, workflow paths—see research §11–§13).

**NEEDS CLARIFICATION**: None remaining for implementation planning.

---

## Phase 1: Design and contracts

**Outputs**:

| Artifact | Purpose |
|----------|---------|
| [data-model.md](./data-model.md) | Entities: UI specification, builder graph, catalog (ui-spec-render), host package, matrix, gap log, demo API; updated for host/render split |
| [contracts/workspace-integration.md](./contracts/workspace-integration.md) | Normative list of repo files to update for FR-027–FR-032 |
| [contracts/README.md](./contracts/README.md) | Index of contracts |
| [quickstart.md](./quickstart.md) | Build order, ports (**4105** demos, **4106** ui-spec-demo), package rename table |

**Agent context**: Run `.specify/scripts/powershell/update-agent-context.ps1 -AgentType cursor-agent` after design artifacts are written.

---

## Phase 2: Implementation planning (high level)

**Stop**: Detailed task breakdown lives in **`tasks.md`** (**/speckit.tasks**), not here.

**Recommended milestone order** (aligned to spec priorities):

1. **Protocol + builders** (**ui-spec**): complete contracts/validation/builders per **FR-001**–**FR-004**, **FR-013**; keep parity with normative doc.
2. **Render engine**: refactor **ngx-smz-ui-spec-render** toward **FR-026** (direct generic catalog); publish as **`@ngx-smz/ui-spec-render`** when renamed (**A-011**).
3. **Host package**: refactor **ngx-smz-ui-spec-host** toward **`@ngx-smz/ui-spec-host`**; single canonical spec input (**FR-011**); host channel (**FR-010**); bindings (**FR-015**).
4. **Workspace integration**: `tsconfig` paths, `angular.json`, `package.json` scripts, `.vscode/tasks`, **`e2e-demos.yml`**, remove **json-render-only** demo route and E2E (**FR-027**–**FR-032**).
5. **Demos**: **`demo/ui-spec-demo`** TabView + API tab + fetch (**FR-022**–**FR-024**); **.NET** API; CORS/ports documented.
6. **Skills + docs**: skills parity, quickstart, matrix, gap log; **CHANGELOG**; optional **constitution** amendment.

**Risk**: Large rename touches many imports—prefer scripted rename or incremental PRs with **A-011** mapping table.

---

## Constitution Check (post–Phase 1)

- **Design artifacts** reference **ui-spec-host** / **ui-spec-render** target names and **workspace-integration** contract for CI/scripts.
- **No** unresolved clarifications.
- **Principle XI**: **quickstart** and **workspace-integration** document **`ng build`** order and **`e2e-demos.yml`** updates.

**Gate**: **Pass** — ready for `/speckit.tasks` or implementation.
