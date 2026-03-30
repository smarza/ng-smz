# Implementation Plan: Catalog, registry and handlers (json-render product completeness)

**Branch**: `236-catalog-registry-handlers` | **Date**: 2026-03-29 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/236-catalog-registry-handlers/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Deliver the **final json-render / SMZ product** (not an MVP): two coordinated tracks documented in **`projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md`** and **`projects/ngx-smz-ui-spec-render/docs/json-render-protocol-coverage-gap.md`**:

1. **Catálogo, ações nomeadas, validação, host, registry, handlers, segurança, E2E** — versioned catalog, pre-render validation, rich host events, application registry, reference handlers for **all §5.12.2 core actions**, demos and Playwright per action/handler family.
2. **Protocolo UI + formulários + superfícies** — expand `JSON_RENDER_PROTOCOL_ELEMENT_KINDS`, map `SmzControlType` / `@ngx-smz/core` modules into declarative kinds (or unified `Input` variants), add prioritized **data/layout** kinds (table, tree, dialog, drawer, tabs, … per tranche in `tasks.md`), and explicit **generic json-render → SMZ** mapping (gap doc §6).

Implementation spans **`@ngx-smz/ui-spec`**, **`@ngx-smz/ui-spec-render`** (including `projects/ngx-smz-ui-spec-render/src/lib/registry/node-registry.ts` and protocol mappers), **`@ngx-smz/ui-spec-host`**, **`@ngx-smz/core`** (`projects/ngx-smz-ui`), **`demo/ui-spec-demo`**, and **`e2e/`**, with tranches and decisions recorded in [research.md](./research.md) and [spec.md](./spec.md) (FR-012–FR-017, US4).

**Wire único de ações (catálogo):** [spec.md](./spec.md) **FR-003** — documentos instância usam **`action: { name, params }`** apenas; sem segundo formato de wire na spec. O documento de produto [catalog-registry-handler-product.md](../../projects/ngx-smz-ui-spec-render/docs/catalog-registry-handler-product.md) §4 e §5.1 descrevem o contrato vs. o estado do código até fechar o Speckit.

## Technical Context

**Language/Version**: TypeScript (workspace version), Angular (workspace version)  
**Primary Dependencies**: Angular core/common/forms/router; workspace packages `@ngx-smz/core`, `@ngx-smz/ui-spec`, `@ngx-smz/ui-spec-render`, `@ngx-smz/ui-spec-host`; Nx monorepo tooling  
**Storage**: N/A (catalog and specs are in-repo artifacts, app state is host responsibility)  
**Testing**: Vitest (unit/integration in library projects); Playwright (E2E under `e2e/` against demos)  
**Target Platform**: Modern evergreen browsers for demos and E2E; libraries target Angular applications per package `peerDependencies`  
**Project Type**: Monorepo libraries + demo consumer app  
**Performance Goals**: Validation runs before render (fail-fast); no hard numeric SLA in spec — standard interactive UI expectations  
**Constraints**: `@ngx-smz/ui-spec` MUST NOT depend on other workspace libraries (Principle XIII); path-mapped `dist/` builds required before demo serve/E2E (Principle XI); ESLint zero warnings on touched TS  
**Library build dependency chain** (when touching multiple packages — lowest dependency first): `projects/ngx-smz-ui` (`@ngx-smz/core`) → `projects/ngx-smz-ui-spec` → `projects/ngx-smz-ui-spec-render` → `projects/ngx-smz-ui-spec-host`. This matches [quickstart.md](./quickstart.md); Nx/Angular CLI project names align with those paths (for example `ng build ngx-smz-ui-spec`).  
**Scale/Scope**: **Full product** — complete **§5.12.2** action set with demos/E2E (**FR-012**, **SC-006**); **approved tranches** for protocol kinds/forms/surfaces from the gap analysis (**FR-014–FR-016**, **SC-007**); living updates to **`json-render-protocol-coverage-gap.md`** (**SC-008**). App-defined action names remain extensible per **FR-011**.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Notes |
|------|--------|--------|
| Library-first + consumer validation | **Pass** | Plan touches ui-spec, ui-spec-render, ui-spec-host, demo; changes validated via demo + E2E per spec. |
| **ui-spec** isolation (XIII) | **Pass** | Catalog types and validation stay in **ui-spec**; registry and Angular services stay in app/demo or optional host helpers without reverse imports. |
| ESLint / TypeScript style | **Pass** | Required on all touched code; no rule relaxations. |
| Static typing (XII) | **Pass** | Named actions use explicit unions/interfaces; `unknown` only at JSON boundaries with narrowing. |
| Public API docs + CHANGELOG | **Pass** | Required for exported validation/event/registry-related APIs. |
| Vitest + Playwright | **Pass** | New behaviors get unit tests; user-visible flows get E2E per SC-001–SC-002. |
| CI / path mappings | **Pass** | Adding or reordering demo/E2E dependencies on `dist/` outputs requires **`.github/workflows/e2e-demos.yml`** (and related) updates — tracked in implementation tasks. |
| Commits (IX) | **Pass** | Regular commits per task group. |

**Post–Phase 1 design review**: [research.md](./research.md), [data-model.md](./data-model.md), and [contracts/](./contracts/) preserve **acyclic** package boundaries and document **host** vs **app** responsibilities. No constitution violations requiring **Complexity Tracking**.

## Project Structure

### Documentation (this feature)

```text
specs/236-catalog-registry-handlers/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
│   ├── named-actions-protocol.md
│   ├── host-action-event-contract.md
│   └── application-registry-pattern.md
└── tasks.md             # Phase 2 task breakdown (speckit.tasks; maintained with the feature — not produced by /speckit.plan)
```

### Source Code (repository root)

```text
projects/ngx-smz-ui-spec/
└── src/lib/
    ├── catalog/           # Protocol element kinds + action catalog model (`json-render-protocol-element-kinds.ts`)
    ├── types/             # json-render document + validation issue types
    ├── validation/        # validate-ui-specification, json-render protocol/expressions
    └── builders/          # Fluent builders (parity with kinds + named actions)

projects/ngx-smz-ui-spec-render/
└── src/lib/
    ├── protocol/          # build-protocol-render-tree.ts — map protocol → render tree
    ├── nodes/             # smz-json-node-host — SMZ / PrimeNG wiring
    ├── registry/          # node-registry.ts — kind → component strategy
    └── validation/        # validate-spec.ts — tree-level rules

projects/ngx-smz-ui-spec-host/
└── src/lib/renderer/      # UiDeclarativeRendererComponent: hostOutcome, action, stateBindingChange

projects/ngx-smz-ui/         # @ngx-smz/core — SmzControlType, smz-tables, smz-dialogs, … (consumer of render mapping)

demo/ui-spec-demo/
└── src/app/               # Isolated demos per action/kind; registry wiring

e2e/
└── *.spec.ts              # Playwright per action family + per major kind tranche

projects/ngx-smz-ui-spec-render/docs/
├── catalog-registry-handler-product.md   # Living checklist §5–§8
└── json-render-protocol-coverage-gap.md    # Living checklist kinds/forms/layouts

.github/workflows/
└── e2e-demos.yml          # Build order + path filters for merge-blocking E2E
```

**Structure Decision**: Work proceeds in the **existing ng-smz monorepo layout** above. No new top-level application; feature delivery is **library + demo + E2E** increments.

**@ngx-smz/layout** (`projects/ngx-smz-ui-layout`): shell and layout **integration** for this feature go through **`@ngx-smz/ui-spec-render`** (e.g. `build-protocol-render-tree`, kinds such as `AppShell` / `smz-layouts` per **tasks.md** T078, T110) and **`@ngx-smz/core`**. **No** dedicated tasks target `projects/ngx-smz-ui-layout` **unless** a follow-up explicitly adds one (e.g. a required public API change in the layout package).

## Complexity Tracking

> No constitution violations require justification for this plan. If implementation later requires **Principle XII** exceptions (e.g. `as any`, double assertion), add a row here before merge.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|----------------------------------------|
| — | — | — |

## Phase outputs

| Phase | Artifact | Path |
|-------|----------|------|
| 0 | Research | [research.md](./research.md) |
| 1 | Data model | [data-model.md](./data-model.md) |
| 1 | Contracts | [contracts/](./contracts/) |
| 1 | Quickstart | [quickstart.md](./quickstart.md) |
| 2 | Task breakdown | [tasks.md](./tasks.md) (produced by **speckit.tasks**; maintained with the feature) |
