# Implementation Plan: Catalog, registry and handlers (json-render product completeness)

**Branch**: `236-catalog-registry-handlers` | **Date**: 2026-03-29 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/236-catalog-registry-handlers/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Deliver a **json-render–aligned** SMZ product slice: a **versioned catalog** of UI kinds and **named actions**, **pre-render validation** of declarative documents (stable issue codes), **rich host events** carrying `actionName`, `params`, and form context, an **application registry** pattern for handlers (with **dispatch-first** policy and **secure** reference implementations), coherent **state binding vs submit** behavior, **documentation**, and **isolated demos + Playwright E2E** per surface. Implementation spans **`@ngx-smz/ui-spec`**, **`@ngx-smz/ui-spec-render`**, **`@ngx-smz/ui-spec-host`**, **`demo/ui-spec-demo`**, and **`e2e/`**, with technical choices recorded in [research.md](./research.md).

## Technical Context

**Language/Version**: TypeScript (workspace version), Angular (workspace version)  
**Primary Dependencies**: Angular core/common/forms/router; workspace packages `@ngx-smz/core`, `@ngx-smz/ui-spec`, `@ngx-smz/ui-spec-render`, `@ngx-smz/ui-spec-host`; Nx monorepo tooling  
**Storage**: N/A (catalog and specs are in-repo artifacts, app state is host responsibility)  
**Testing**: Vitest (unit/integration in library projects); Playwright (E2E under `e2e/` against demos)  
**Target Platform**: Modern evergreen browsers for demos and E2E; libraries target Angular applications per package `peerDependencies`  
**Project Type**: Monorepo libraries + demo consumer app  
**Performance Goals**: Validation runs before render (fail-fast); no hard numeric SLA in spec — standard interactive UI expectations  
**Constraints**: `@ngx-smz/ui-spec` MUST NOT depend on other workspace libraries (Principle XIII); path-mapped `dist/` builds required before demo serve/E2E (Principle XI); ESLint zero warnings on touched TS  
**Scale/Scope**: v1 reference catalog actions per **FR-011**; extensible app-defined action names; coverage matrix for demos/E2E per **FR-010**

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
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
projects/ngx-smz-ui-spec/
└── src/lib/
    ├── catalog/           # Protocol element kinds; extend for action catalog model
    ├── types/             # json-render document + validation issue types
    ├── validation/        # validate-ui-specification, json-render protocol/expressions
    └── builders/          # Fluent builders (parity with named actions as needed)

projects/ngx-smz-ui-spec-render/
└── src/lib/               # Map declarative props → SMZ tree; preserve full action payload

projects/ngx-smz-ui-spec-host/
└── src/lib/renderer/      # UiDeclarativeRendererComponent: hostOutcome, action, stateBindingChange

demo/ui-spec-demo/
└── src/app/               # Isolated demos per surface; registry wiring

e2e/
└── *.spec.ts              # Playwright contracts for observable behavior

.github/workflows/
└── e2e-demos.yml          # Build order + path filters for merge-blocking E2E
```

**Structure Decision**: Work proceeds in the **existing ng-smz monorepo layout** above. No new top-level application; feature delivery is **library + demo + E2E** increments.

## Complexity Tracking

> No constitution violations require justification for this plan.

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
| 2 | Task breakdown | `tasks.md` (**speckit.tasks** — not created by this command) |
