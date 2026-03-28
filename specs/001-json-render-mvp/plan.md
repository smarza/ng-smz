# Implementation Plan: @ngx-smz/ui-spec-render MVP (declarative login)

**Branch**: `001-json-render-mvp` | **Date**: 2026-03-24 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-json-render-mvp/spec.md` (including clarifications: validation `Output`, best-effort a11y, app-relative `navigate` only, runtime spec replacement).

## Summary

Introduce a new **publishable Angular library** **`@ngx-smz/ui-spec-render`** that renders the **reference login screen** from an **SMZ declarative JSON spec** (tree of typed nodes), wires **Reactive Forms** with validators (**required**, **email**, **minLength**, **maxLength**), maps leaf/layout nodes to **@ngx-smz/core** building blocks and patterns (forms, layout, cards/headings via composition—**PrimeNG is not part of the public contract**), and emits **structured user outcomes** (`submit`, `navigate`) plus a **separate validation error stream** for invalid specs. **demos** (or a dedicated route within it) validates integration. **Vitest** covers spec validation, registry, and form-factory logic; **Playwright** covers the rendered login happy path and keyboard smoke per **SC-006** / **SC-007**.

## Technical Context

**Language/Version**: TypeScript ~5.9.3, Angular ^21.1.x (workspace)  
**Primary Dependencies**: `@angular/core`, `@angular/forms`, `@angular/common`; **peer** `@ngx-smz/core` (workspace builds to `dist/ngx-smz-ui`); ng-packagr for the new library  
**Storage**: N/A (in-memory spec and `FormGroup` state only)  
**Testing**: **Vitest** (unit, per constitution and spec); **Playwright** for E2E on **demos** consumer; workspace ESLint on touched TypeScript  
**Target Platform**: Modern evergreen browsers (same as other SMZ apps); **no SSR** for the renderer (spec **FR-013**)  
**Project Type**: Angular CLI monorepo — **new secondary publishable library** + **demos** integration  
**Performance Goals**: First interactive login screen after valid spec under **~1 s** on a dev machine (non-binding; regressions caught qualitatively); no spec size targets beyond MVP single-page login  
**Constraints**: Invalid specs never silent-fail (**FR-011**); `navigate` targets **app-relative paths** with concrete shape per [contracts/json-render-public-api.md](./contracts/json-render-public-api.md) §5 (**FR-009**); runtime spec swap re-validates (**FR-015**); ESLint **zero warnings** on affected code (incremental passes during implementation; final full-scope gate in [tasks.md](./tasks.md))  
**Scale/Scope**: One node catalog (~14 types), one reference composition (login), single package (**FR-012**)

## Constitution Check

*GATE: Passed before Phase 0 research. Re-checked after Phase 1 design.*

- **Library-first**: New package **`@ngx-smz/ui-spec-render`** is a published library; **demos** (or agreed consumer) MUST build against `dist` and validate integration when behavior or public API changes. Changes to **@ngx-smz/core** are avoided unless a shared abstraction is required; any such change needs Vitest/E2E/CHANGELOG per scope.
- **ESLint**: All new/edited TypeScript in `projects/ngx-smz-ui-spec-render`, `projects/demos` (integration), and shared config paths MUST pass with **zero warnings**. Run ESLint on touched `json-render` paths after foundational work and after major renderer milestones where practical; the feature **tasks** include an early checkpoint plus a final full-scope lint before release hygiene.
- **TypeScript style**: Explicit modifiers, explicit return types, braced conditionals, minimal public API, JSDoc on **public** exports.
- **Docs**: Public exports (component, main types, validation errors) documented per Principle IV.
- **Tests**: **Vitest** for validators, spec parsing, registry, form factory; **Playwright** for login flow, keyboard checks (**SC-006**), spec swap (**SC-007**) when E2E is in scope for this feature.
- **CHANGELOG**: Root **`CHANGELOG.md`** MUST include an entry for the **initial** `@ngx-smz/ui-spec-render` publication and any user-visible follow-ups (extend Principle VIII practice to this package name).
- **Commits**: Regular commits per buildable slice (scaffold → validation → renderer → demos → tests).

**Post-design check**: Phase 1 adds `contracts/` and `data-model.md` only; no constitution violation. Third publishable library is justified by spec (**FR-012** single package for json-render). **Complexity Tracking** not required.

## Project Structure

### Documentation (this feature)

```text
specs/001-json-render-mvp/
├── plan.md              # This file
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/           # Phase 1
│   └── json-render-public-api.md
└── tasks.md             # Created by /speckit.tasks (not this command)
```

### Source Code (repository root)

```text
projects/ngx-smz-ui-spec-render/          # NEW: @ngx-smz/ui-spec-render (ng-packagr)
├── ng-package.json
├── src/
│   ├── lib/
│   │   ├── json-renderer/             # SmzJsonRendererComponent, template, styles
│   │   ├── registry/                  # node type → renderer / component factory
│   │   ├── validation/                # SmzJsonRenderSpec structural + semantic validation
│   │   ├── forms/                     # FormGroup factory from form subtree + validators
│   │   ├── render-context/            # shared context (forms map, dispatch)
│   │   ├── nodes/                     # per-type renderers (presentational + host bindings)
│   │   └── types/                     # SmzJsonRenderSpec, SmzNode, actions, events
│   └── public-api.ts
├── tsconfig.lib.json
└── tsconfig.spec.json                 # Vitest (to be wired in tasks)

projects/ngx-smz-ui/                   # @ngx-smz/core (dependency; avoid unnecessary edits)
projects/demos/                        # Integration: route + sample spec JSON + host handler
dist/ngx-smz-ui-spec-render/              # Build output (path alias target)
```

**Structure Decision**: Add **`projects/ngx-smz-ui-spec-render`** as a standard Angular library project registered in **`angular.json`**, with **`tsconfig`** path alias **`@ngx-smz/ui-spec-render` → `dist/ngx-smz-ui-spec-render`** (mirror **@ngx-smz/core** pattern). Consumer **demos** imports the built package from `dist` during local dev per **AGENTS.md** workflow (build json-render after core). Implementation composes **existing** SMZ form and layout patterns from **@ngx-smz/core** rather than duplicating PrimeNG usage in the new public API.

## Complexity Tracking

> **None.**
