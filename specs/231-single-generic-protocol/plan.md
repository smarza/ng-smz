# Implementation Plan: Single generic json-render protocol (legacy removal)

**Branch**: `231-single-generic-protocol` | **Date**: 2026-03-26 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/231-single-generic-protocol/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Remove **`SmzJsonRendererComponent`** and all public/demo reliance on the standalone MVP json-render path. Align **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-host**, and **@ngx-smz/ui-spec-render** on **one** canonical interchange: the generic json-render protocol defined in **`projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`**. Retire dual-spec support, SMZ-prefixed parallel interchange types, and normalization bridges that exist only to reconcile multiple **public** authoring shapes. Update types, validation, host document detection, imports, docs, and skills so the stack presents a single protocol story; cover regression through the **host + render** pipeline and existing validators. See **`research.md`** for consolidated decisions.

## Technical Context

**Language/Version**: TypeScript (workspace version), Angular (workspace version)  
**Primary Dependencies**: Nx monorepo; Angular CDK/components; NgXS where used by SMZ UI; Vitest; Playwright  
**Storage**: N/A (in-memory/document payloads only)  
**Testing**: Vitest (unit/component), Playwright (E2E demos)  
**Target Platform**: Modern browsers; Angular libraries consumed via npm/path mapping  
**Project Type**: Angular library workspace (`projects/ngx-smz-*`) plus demo apps  
**Performance Goals**: N/A beyond existing render/host budgets (no new performance SLA in spec)  
**Constraints**: Single public interchange; structured validation failures for invalid docs; ESLint zero warnings; CI must pre-build path-mapped `dist/` for demos/E2E  
**Scale/Scope**: Three primary libraries (ui-spec, ui-spec-host, ui-spec-render), shared validation/import code, demos/E2E, workspace docs and Cursor skills

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Align with `.specify/memory/constitution.md` (ng-smz). Typical gates:

- **Library-first**: Change touches **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-host**, **@ngx-smz/ui-spec-render** (and possibly **@ngx-smz/core** via SMZ UI). Scope includes those packages and consumer validation (e.g. **demos**) per feature spec Engineering alignment and Principle I.
- **ESLint**: Zero warnings/errors on affected TypeScript; no rule relaxations to hide issues.
- **TypeScript style**: Explicit `public`/`private`/`protected`, explicit return types, braced `if`/`else`, minimal public API, comments only where non-obvious.
- **Docs**: Public API additions/changes have short, human-readable documentation (JSDoc as used in repo).
- **Tests**: Behavior covered by **Vitest**; user journeys by **Playwright** when E2E paths change. Component tests tied to **removed** `SmzJsonRendererComponent` are **replaced** by host/render coverage — no legacy exemption required if suites are migrated.
- **CHANGELOG**: User-visible **@ngx-smz/ui-spec** / **@ngx-smz/ui-spec-host** / **@ngx-smz/ui-spec-render** (and **@ngx-smz/core** if applicable) updates reflected in root **CHANGELOG.md** (concise, objective), per spec **A-001** and Principle VIII.
- **CI / path mappings**: If **demos** or merge-blocking E2E dependencies change, **`.github/workflows/e2e-demos.yml`** build steps and `paths:` filters updated per Principle XI.
- **Commits**: Regular commits per successful stage or task group (Principle IX).

**Gate result (pre-research)**: **PASS** — no constitution violations planned; feature spec narrows validation to integrated stack + docs.

**Gate result (post-design, after `research.md`, `data-model.md`, `contracts/`, `quickstart.md`)**: **PASS** — design stays within library-first scope; testing/changelog/CI expectations documented in **quickstart.md**; no unjustified complexity requiring **Complexity Tracking**.

## Project Structure

### Documentation (this feature)

```text
specs/231-single-generic-protocol/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
│   └── canonical-json-render-protocol.md
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
projects/ngx-smz-ui-spec/
├── src/lib/
│   ├── builders/
│   ├── types/                 # JsonRender* document/element types, validation issues
│   └── validation/
└── src/public-api.ts

projects/ngx-smz-ui-spec-host/
├── src/lib/
│   ├── catalog/               # ui-specification-document-shape, host wiring
│   └── ...
└── src/public-api.ts

projects/ngx-smz-ui-spec-render/
├── src/lib/
│   ├── json-renderer/         # SmzJsonRendererComponent — targeted for removal
│   ├── import/                # e.g. json-render-dev-to-smz bridges
│   ├── validation/
│   └── ...
├── docs/
│   └── json-render-documentation.md   # normative protocol (single source of truth)
└── src/public-api.ts

demo/ / apps/                    # demos consuming path-mapped libraries (validate per quickstart)

.github/workflows/
└── e2e-demos.yml                # CI build order / paths for demos E2E
```

**Structure Decision**: Work is confined to the **ngx-smz** Angular libraries above, normative **docs** under `ngx-smz-ui-spec-render`, workspace **specs** and **.cursor** skills, and **CI** when demo/E2E dependencies shift. No new top-level services or storage layers.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |
