# Implementation Plan: Fluent end-to-end JsonRender document builder

**Branch**: `235-fluent-document-builder` | **Date**: 2026-03-28 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/235-fluent-document-builder/spec.md`

**Note**: This file was produced by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

**Primary requirement**: Let consumers author a full **`JsonRenderSpecificationDocument`** from **`createUiSpecificationDocumentBuilder()`** in one coherent fluent flow: define **version** (and optional **state**), define the **root** and **nested children** with **unambiguous hierarchy**, then terminate with **`build()`** (and optionally **`buildSignal()`** for reactive reads). Preserve the existing wire contract (`version`, `root`, flat `elements`, optional `state`) and **`writeInto`** flattening semantics.

**Technical approach** (from [research.md](./research.md)): Add **`root(elementId, kind, configure)`** and **`child(...)`** on the element surface using **scoped callback composition** (spec Candidate A). Implement a single internal **`materializeDocument()`** (name TBD in implementation) used by both **`build()`** and **`buildSignal()`**; deprecate **`Build()`** in favor of **`buildSignal()`** with JSDoc. Keep **`JsonRenderElementBuilder`** as the node implementation; extend the document builder only. Migrate **demo** reference builders after parity tests.

## Technical Context

**Language/Version**: TypeScript (workspace version), Angular (workspace version; `@angular/core` for `Signal`, `computed`, `signal` where reactive API remains).  
**Primary Dependencies**: `@angular/core` (signals), `tslib`; **no** other workspace libraries in **@ngx-smz/ui-spec** (Principle XIII).  
**Storage**: N/A (in-memory builder graph only).  
**Testing**: Vitest for unit tests under `projects/ngx-smz-ui-spec`; Playwright E2E when demo user flows need regression (existing demo gates).  
**Target Platform**: Angular library consumers; same browsers as workspace demos.  
**Project Type**: Monorepo **library** package (**@ngx-smz/ui-spec**) plus **demo** validation (**demo/ui-spec-demo**).  
**Performance Goals**: Authoring/build is synchronous and cheap; no new runtime hot-path requirements beyond current `writeInto` traversal.  
**Constraints**: Preserve document JSON shape; additive API first; minimize breaking changes; Principle XII honest typing (no unsafe assertions to fix callback typing).  
**Scale/Scope**: All public builder call sites in repo + skills/docs references; two validated scenarios (login reference, API validation errors pattern).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design (below).*

| Gate | Status | Notes |
|------|--------|--------|
| Library-first + consumer validation | Pass | Touch **@ngx-smz/ui-spec**; validate via **ui-spec-demo** when behavior/API changes. |
| Principle XIII (ui-spec isolation) | Pass | Implementation stays under `projects/ngx-smz-ui-spec/`; no imports from `@ngx-smz/*` workspace packages. |
| ESLint zero warnings | Pass | Required on touched files at merge. |
| TypeScript style (III) | Pass | Explicit modifiers/returns/braced conditionals; minimal new public surface. |
| Static typing (XII) | Pass | Callback signatures use protocol kinds and typed builders; avoid `as any` / double assertions; prefer generics/helpers over casts. |
| Public API docs (IV) | Pass | New `root`, `child`, `build`, `buildSignal` documented; `Build()` deprecation note. |
| Tests (V) | Pass | Vitest for equivalence and tree cases; E2E if demo routes change behavior. |
| CHANGELOG (VIII) | Pass | Entry for user-visible **@ngx-smz/ui-spec** API additions/deprecations. |
| CI / path mappings (XI) | Pass | No new path-mapped dependency expected; if demo import graph changes, update `e2e-demos.yml` accordingly. |
| Commits (IX) | Pass | Regular commits per stage. |

**Pre-Phase 0 verdict**: **PASS** — no NEEDS CLARIFICATION items blocking research.

### Post-Phase 1 Constitution Check (re-evaluation)

Design artifacts ([data-model.md](./data-model.md), [contracts/](./contracts/)) preserve isolation, honest contracts, and additive public API. No constitution violations identified; **Complexity Tracking** remains empty.

## Project Structure

### Documentation (this feature)

```text
specs/235-fluent-document-builder/
├── plan.md              # This file
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/           # Phase 1
│   └── fluent-document-builder-public-api.md
└── tasks.md             # Phase 2 (/speckit.tasks — not created here)
```

### Source Code (repository root)

```text
projects/ngx-smz-ui-spec/
├── src/lib/builders/
│   ├── json-render-element-builder.ts    # Element node fluent API; may gain scoped child helpers or stay target of document callbacks
│   ├── ui-specification-document-builder.ts  # Primary change: root/child fluent entry, build/buildSignal
│   └── builders-round-trip.spec.ts       # Extend for equivalence
├── src/public-api.ts
└── package.json

demo/ui-spec-demo/
└── src/app/pages/demos/ui-spec-ui-render/
    └── build-login-reference-specification.ts   # Migrate fluent document path

.cursor/skills/builder-code/
└── SKILL.md                              # Update examples when API ships
```

**Structure Decision**: All library changes live in **`projects/ngx-smz-ui-spec`**. Demos consume the published API path; follow Principle XI build order (**ngx-smz-ui-spec** before apps that path-map **`dist/`**).

## Complexity Tracking

> No constitution violations requiring justification for this feature.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |
