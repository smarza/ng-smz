# Implementation Plan: Strong typing for UI specification element types

**Branch**: `233-ui-spec-strong-typing` | **Date**: 2026-03-28 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/233-ui-spec-strong-typing/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Align **@ngx-smz/ui-spec** authoring APIs and the **element node** document model with the **canonical json-render protocol element kinds** already defined in **@ngx-smz/ui-spec-render** (`JsonRenderProtocolElementKind`, `JSON_RENDER_PROTOCOL_ELEMENT_KINDS`), eliminating unconstrained `string` for element `type` in builders and exported types. Remove **legacy `smz.*` wire-type acceptance** from **@ngx-smz/ui-spec-host** catalog checks so the supported-kind boundary matches the documented protocol only (**FR-005**, **FR-007**, **SC-005**). Update **demo/ui-spec-demo**, **Vitest** suites, and any **ui-spec-render** tests/paths that still assume `smz.*` interchange at the host or default normalization pipeline. Document breaking changes and migration in **CHANGELOG.md** and (where applicable) package **README** / public JSDoc. See **`research.md`** for peer-dependency strategy, document `type` typing, and optional follow-up for legacy normalization extraction.

## Technical Context

**Language/Version**: TypeScript (workspace ~5.9), Angular (^21.1.x)  
**Primary Dependencies**: **@ngx-smz/ui-spec** (`projects/ngx-smz-ui-spec`), **@ngx-smz/ui-spec-render** (`projects/ngx-smz-ui-spec-render`), **@ngx-smz/ui-spec-host** (`projects/ngx-smz-ui-spec-host`); Angular signals where builders already use them  
**Storage**: N/A (in-memory specs; external JSON remains runtime-validated)  
**Testing**: Vitest in each affected library (`ngx-smz-ui-spec`, `ngx-smz-ui-spec-host`, `ngx-smz-ui-spec-render` as needed); Playwright E2E if demos or E2E contracts break  
**Target Platform**: Modern browsers; libraries consumed via npm or workspace `tsconfig` path mapping to `dist/`  
**Project Type**: Angular library monorepo + **demo/ui-spec-demo**  
**Performance Goals**: N/A (typing and boundary checks; no new hot paths)  
**Constraints**: ESLint zero warnings; explicit TS modifiers and return types; **single source of truth** for protocol kinds (**FR-003**); **build order** `ngx-smz-ui-spec-render` → `ngx-smz-ui-spec` → `ngx-smz-ui-spec-host` once **@ngx-smz/ui-spec** imports types from render (see **quickstart.md**)  
**Scale/Scope**: Three publishable packages + demo; public API and tests that reference `smz.*` flat documents

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Align with `.specify/memory/constitution.md` (ng-smz). Typical gates:

- **Library-first**: Changes touch **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, and **@ngx-smz/ui-spec-host**. Validate via **demo/ui-spec-demo** (and any existing E2E that imports these packages) per Principle I and spec Engineering alignment.
- **ESLint**: Zero warnings/errors on affected TypeScript; no rule relaxations to hide issues.
- **TypeScript style**: Explicit `public`/`private`/`protected`, explicit return types, braced `if`/`else`, minimal public API, comments only where non-obvious.
- **Docs**: Public factory, builder, and exported types updated with concise JSDoc; migration notes for breaking typings and host behavior.
- **Tests**: New or updated **Vitest** coverage for protocol-only kinds and unsupported `smz.*` at host catalog boundary; adjust **ui-spec-render** tests that still encode `smz.*` as the primary interchange where the spec requires protocol-only.
- **CHANGELOG**: User-visible changes for **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, and **@ngx-smz/ui-spec-host** documented in root **CHANGELOG.md** (Principle VIII); breaking changes called out with migration steps (**FR-006**).
- **CI / path mappings**: No new packages; ensure workflows that build **ui-spec** / **ui-spec-host** / **ui-spec-demo** pre-build **ui-spec-render** first. Update **`.github/workflows/e2e-demos.yml`** `paths:` / build steps if the feature adds or moves dependencies (Principle XI).
- **Commits**: Regular commits per successful stage or task group (Principle IX).

**Gate result (pre-research)**: **PASS** — scope is libraries + demo + tests; no exemption required.

**Gate result (post-design, after `research.md`, `data-model.md`, `contracts/`, `quickstart.md`)**: **PASS** — peer dependency and build order documented; breaking-change and test expectations captured; **Complexity Tracking** empty.

## Project Structure

### Documentation (this feature)

```text
specs/233-ui-spec-strong-typing/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
│   └── ui-spec-protocol-kinds-contract.md
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
projects/ngx-smz-ui-spec/
├── src/lib/types/json-render-element.types.ts
├── src/lib/builders/json-render-element-builder.ts
├── src/lib/builders/ui-specification-document-builder.ts
├── src/lib/builders/builders-round-trip.spec.ts
├── src/public-api.ts
└── package.json                          # peer: @ngx-smz/ui-spec-render (see research.md)

projects/ngx-smz-ui-spec-render/
├── src/lib/catalog/json-render-protocol-element-kinds.ts
├── src/lib/import/normalize-json-render-tree-input.ts   # legacy smz.* path: see research.md
└── src/lib/validation/*.spec.ts                         # smz.* fixtures if any

projects/ngx-smz-ui-spec-host/
├── src/lib/catalog/supported-ui-render-kinds.ts         # remove LEGACY_SMZ_* (FR-007)
├── src/lib/catalog/collect-unsupported-kind-issues.ts
├── src/lib/renderer/spec-replace.spec.ts                # update fixtures
└── src/lib/specification-input/resolve-ui-render-specification-host-outcome.ts

demo/ui-spec-demo/
└── src/app/pages/demos/ui-spec-ui-render/
    └── build-login-reference-specification.ts
```

**Structure Decision**: Implementation spans **ui-spec** (types + builders + public API + peer dep), **ui-spec-host** (catalog guard), **ui-spec-render** (canonical kinds + optional normalization split per **research.md**), and **ui-spec-demo** (call sites). No new top-level package.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |
