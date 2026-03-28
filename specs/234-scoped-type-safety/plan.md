# Implementation Plan: Scoped static typing hardening (demo + ui-spec packages)

**Branch**: `234-scoped-type-safety` | **Date**: 2026-03-28 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/234-scoped-type-safety/spec.md`

**Note**: This plan follows `.specify/templates/plan-template.md` and `.specify/memory/constitution.md` (v2.3.0).

## Summary

Remove compiler-bypass patterns (`as any`, `as unknown`, double assertions) and replace **inappropriate** `unknown` annotations with honest contracts in four scoped areas only: **`demo/`** (ui-spec demo app), **`projects/ngx-smz-ui-spec`**, **`projects/ngx-smz-ui-spec-host`**, and **`projects/ngx-smz-ui-spec-render`**. Preserve runtime behavior except where correctness requires a change; keep `unknown` at true validation boundaries. Deliver an inventory (see [research.md](./research.md)), then fix in the priority order from the spec, using `satisfies`, stronger types, guards, generics, and adapters—aligned with **Principle XII**.

## Technical Context

**Language/Version**: TypeScript ~5.9 (workspace), ES2022 target per libraries  
**Primary Dependencies**: Angular ^21.1.x, **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, **@ngx-smz/ui-spec-host** (workspace path mappings to `dist/`), ng-packagr for libraries  
**Storage**: N/A (in-memory specs; no persistence requirement for this feature)  
**Testing**: **Vitest** via `ng test` for scoped projects (`test:ui-spec`, `test:ui-spec-render`, `test:ui-spec-host`); **Playwright** for E2E when demo flows are touched  
**Target Platform**: Browsers (Angular apps); Node for build/test  
**Project Type**: Angular workspace monorepo: three publishable ui-spec libraries + **demo/ui-spec-demo** consumer  
**Performance Goals**: No regression vs baseline bundle/runtime for equivalent specs; typing work should not add heavy runtime validation layers unless spec-required  
**Constraints**: Do not weaken `tsconfig` or ESLint; no new `any` as default escape; public API stable unless defect documented (spec FR-007, constitution VI & XII)  
**Scale/Scope**: Four path roots only; incremental PR-sized edits; baseline assertion counts captured in research

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Align with `.specify/memory/constitution.md` (ng-smz v2.3.0). Typical gates:

- **Library-first / validation**: This feature intentionally includes **@ngx-smz/ui-spec** (per spec FR-001), which is not named in Principle I’s bullet list but is a first-class consumer-facing library in this initiative; validate **demo/ui-spec-demo** after library builds when behavior or types affect integration.
- **ESLint**: Zero warnings/errors on affected TypeScript; no rule relaxations.
- **TypeScript style (III)**: Explicit modifiers, return types, braced conditionals, minimal public API.
- **Static typing (XII)**: No unsafe assertions to silence errors; no `unknown` for known spec/config literals; `unknown` only at boundaries with narrowing; prefer `satisfies`, guards, unions; preserve runtime behavior unless correctness requires otherwise.
- **Docs**: Document any public API typing change (IV, VIII).
- **Tests**: Vitest for unit-level regressions; Playwright if demo E2E paths change.
- **CHANGELOG**: Update root `CHANGELOG.md` for user-visible library changes (VIII).
- **CI / path mappings (XI)**: Update **`.github/workflows/e2e-demos.yml`** only if build order, pre-build steps, or `paths:` filters must change for this work.

**Gate result (pre-research)**: **PASS** — scope is typing discipline inside agreed roots; no compiler weakening; exemptions only via Complexity Tracking if an interim assert is unavoidable.

**Gate result (post-design)**: **PASS** — [research.md](./research.md) distinguishes boundary `unknown` (validators) from fixable patterns; contracts document boundary vs internal typing.

## Project Structure

### Documentation (this feature)

```text
specs/234-scoped-type-safety/
├── plan.md              # This file
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/           # Phase 1
└── tasks.md             # /speckit.tasks (not created here)
```

### Source Code (repository root)

```text
demo/ui-spec-demo/
└── src/app/...          # Reference builders, demo pages (e.g. ui-spec-ui-render)

projects/ngx-smz-ui-spec/
└── src/lib/             # Builders, validation, types, tests

projects/ngx-smz-ui-spec-host/
└── src/lib/             # Host components, specification input, tests

projects/ngx-smz-ui-spec-render/
└── src/lib/             # Normalization, validation, catalog, tests
```

**Structure Decision**: Implementation stays under these four trees only (spec **FR-001**, **SC-005**). No edits to `projects/ngx-smz-ui`, `projects/ngx-smz-ui-layout`, `projects/demos`, or other apps unless scope is formally expanded.

## Complexity Tracking

> No constitution exemptions required at planning time. If implementation discovers a case where Principle XII cannot be met without a temporary assert, add a row below with justification and follow-up.

| Violation | Justification | Follow-up |
|-----------|---------------|-----------|
| `malformedFlatPassThrough` in `normalize-json-render-tree-input.ts` uses `input as unknown as JsonRenderTreeSpec` | Malformed flat documents (missing root element or invalid root entry) must pass through so downstream validation and `collectNodesDepthFirst` surface errors; structural proof would duplicate validation or change runtime ordering. | Prefer a single typed error path or explicit `Result` type when the render pipeline is refactored. |
