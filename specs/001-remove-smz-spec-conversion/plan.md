# Implementation Plan: Remove duplicate raw-to-renderer specification mapping

**Branch**: `001-remove-smz-spec-conversion` | **Date**: 2026-03-27 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/001-remove-smz-spec-conversion/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Remove the **intermediate SMZ-shaped tree** and **`smz.*` node-type aliases** from the host → **@ngx-smz/ui-spec-render** pipeline. After the change, **validated canonical protocol documents** (flat `root` + `elements` per `json-render-documentation.md`) drive dispatch and templates using **protocol element names** (e.g. `Form`), not parallel types such as `SmzNodeType` / `smz.form`. **Structural** normalization (flat → nested tree for recursive rendering) may remain, but must **preserve** `type` strings and must **not** call `mapNestedSpecificationNodeToSmzNode` or equivalent renames.

**Preserved**: **FR-011 / FR-012** — same supported catalog behaviors; **presentation** mapping from raw `props` to Tailwind/CSS (e.g. `layout-host-classes.ts`) stays; it is not part of the removed layer.

**Failure policy (spec Clarifications + FR-015)**: If render encounters a node type **not implemented** by the renderer, the product MUST **fail with a structured, observable error** (host-visible where outcomes exist)—**not** silent skip, not placeholder-as-success without failure.

**Documentation (spec FR-013 / FR-014, SC-005)**: Audit and update **all** agreed library-facing docs (README, `projects/*/docs/**`, public JSDoc on integration paths), plus workspace specs and **Cursor skills** that describe authoring/interchange, so **no** primary narrative remains that presents the removed SMZ conversion or `smz.*` element vocabulary as the current path. Historical content must be labeled superseded. Maintain an **audit log** of reviewed surfaces for **SC-005**.

**See**: `research.md` (decisions), `data-model.md` (entities), `contracts/` (pipeline + migration), `quickstart.md` (build/validate).

## Technical Context

**Language/Version**: TypeScript (workspace version), Angular (workspace version)  
**Primary Dependencies**: Nx monorepo; **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, **@ngx-smz/ui-spec-host**; Vitest; Playwright  
**Storage**: N/A (in-memory specification documents only)  
**Testing**: Vitest (unit/integration in libraries); Playwright (E2E demos when flows touch host/render); tests for **unimplemented node type** → structured error (**FR-015**)  
**Target Platform**: Modern browsers; Angular libraries via npm/path mapping  
**Project Type**: Angular library workspace (`projects/ngx-smz-*`) plus **demos**  
**Performance Goals**: N/A beyond existing render budgets (no new SLA in spec)  
**Constraints**: ESLint zero warnings; single source of truth for element `type` strings aligned with normative doc; **CHANGELOG** for breaking public API; CI pre-builds path-mapped `dist/` per Principle XI  
**Scale/Scope**: Host catalog + renderer (`import/`, `protocol/`, `validation/`, `nodes/`, `types/`, `registry/`), public APIs of both packages, tests, workspace docs touching `SmzJsonRenderSpec` / conversion helpers, documentation audit (**FR-013**–**FR-014**)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Align with `.specify/memory/constitution.md` (ng-smz). Typical gates:

- **Library-first**: Touches **@ngx-smz/ui-spec-render** and **@ngx-smz/ui-spec-host** (and possibly **@ngx-smz/ui-spec** if validation/catalog types move). Validate via **demos** (or documented consumer) when behavior or public API changes (Principle I).
- **ESLint**: Zero warnings/errors on affected TypeScript.
- **TypeScript style**: Explicit visibility, explicit return types, braced conditionals, minimal public API.
- **Docs**: JSDoc on new/changed **public** exports; library markdown audit per **FR-013** / **SC-005**.
- **Tests**: **Vitest** for changed behavior (including **FR-015** paths); **Playwright** if E2E demo paths break.
- **CHANGELOG**: Root **CHANGELOG.md** updated for user-visible **@ngx-smz/ui-spec-render** / **@ngx-smz/ui-spec-host** changes (Principle VIII).
- **CI / path mappings**: Update **`.github/workflows/e2e-demos.yml`** if demo dependencies or build order change (Principle XI).
- **Commits**: Regular commits per stage (Principle IX).

**Gate result (pre-research)**: **PASS** — spec has no unresolved **[NEEDS CLARIFICATION]**; **FR-015** fixed by clarification session.

**Gate result (post-design)**: **PASS** — `research.md` covers pipeline, naming, docs, and failure policy; `contracts/` updated; `quickstart.md` documents validation; Complexity Tracking empty.

## Project Structure

### Documentation (this feature)

```text
specs/001-remove-smz-spec-conversion/
├── plan.md              # This file
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/           # Phase 1
│   ├── validated-spec-to-render-pipeline.md
│   └── public-api-migration.md
└── tasks.md             # Phase 2 (/speckit.tasks — not created here)
```

### Source Code (repository root)

```text
projects/ngx-smz-ui-spec-host/
├── src/lib/
│   ├── catalog/                    # convert-validated-ui-specification-to-smz-spec.ts, supported-ui-render-kinds.ts
│   ├── renderer/                   # ui-declarative-renderer.component.ts
│   └── integration/                # tests referencing conversion
└── src/public-api.ts

projects/ngx-smz-ui-spec-render/
├── src/lib/
│   ├── import/                     # json-render-dev-to-smz.ts
│   ├── protocol/                   # map-protocol-to-smz-tree.ts
│   ├── types/                      # json-render-spec.types.ts
│   ├── validation/                 # validate-spec.ts
│   ├── registry/                   # node-registry.ts
│   ├── nodes/
│   │   ├── smz-json-node-host.component.*
│   │   ├── layout/layout-host-classes.ts   # retained (presentation)
│   │   └── fields/field-node-types.ts
│   └── ...
├── docs/json-render-documentation.md    # normative protocol
└── src/public-api.ts

demo/                               # consumer validation
.github/workflows/e2e-demos.yml
```

**Structure Decision**: Implementation is confined to **ngx-smz-ui-spec-host**, **ngx-smz-ui-spec-render**, shared **@ngx-smz/ui-spec** if catalog types move, **demos**, root **CHANGELOG.md**, workspace specs/docs, and **`.cursor/skills`** per **FR-014**. **No** new services or storage.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |
