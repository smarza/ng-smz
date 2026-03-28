# Implementation Plan: Fluent JsonRender element builder readability

**Branch**: `232-fluent-json-render-builder` | **Date**: 2026-03-28 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/232-fluent-json-render-builder/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Refactor **`JsonRenderElementBuilder`** (and closely coupled call sites) so public fluent methods use **short, intention-revealing names** without redundant `set*` prefixes where clarity allows, without embedding **`JsonRender`** in **method** identifiers, and with **materialize** terminology replaced by plainer verbs where those APIs remain public. Align **`UiSpecificationDocumentBuilder`** with any renamed subtree emission API. Update **demos**, **Vitest** specs, **README** / package-facing docs, **CHANGELOG**, and **builder-code** guidance (`.cursor/skills/builder-code/SKILL.md` and `projects/ngx-smz-ui-spec/docs/references/skills/builder-code/SKILL.md`, plus **`.github`** prompts if they duplicate method names). Behavior and emitted canonical documents stay equivalent (**FR-002**). See **`research.md`** for naming decisions and alternatives.

## Technical Context

**Language/Version**: TypeScript (workspace version), Angular (workspace version)  
**Primary Dependencies**: Nx monorepo; Angular signals (`signal`, `computed`); **@ngx-smz/ui-spec** public API in `projects/ngx-smz-ui-spec`  
**Storage**: N/A (in-memory builder state only)  
**Testing**: Vitest (`projects/ngx-smz-ui-spec` unit tests such as `builders-round-trip.spec.ts`); Playwright E2E unchanged unless demo routes break  
**Target Platform**: Modern browsers; Angular libraries consumed via npm/path mapping  
**Project Type**: Angular library workspace (`projects/ngx-smz-*`) plus **demo/ui-spec-demo**  
**Performance Goals**: N/A (rename-only; no new runtime paths)  
**Constraints**: ESLint zero warnings; explicit TS return types; public methods remain documented; **no** `JsonRender` token in **method** names per **FR-001**; consumer build validation for **ui-spec-demo**  
**Scale/Scope**: One primary builder class + document builder touchpoint; ~2 skill/prompt locations; one large demo file (`build-login-reference-specification.ts`); optional alignment of **`.github/copilot-instructions.md`** / prompts that list old method names

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Align with `.specify/memory/constitution.md` (ng-smz). Typical gates:

- **Library-first**: Change touches **@ngx-smz/ui-spec** (source `projects/ngx-smz-ui-spec`). Validate via **demo/ui-spec-demo** per Principle I and spec Engineering alignment.
- **ESLint**: Zero warnings/errors on affected TypeScript; no rule relaxations to hide issues.
- **TypeScript style**: Explicit `public`/`private`/`protected`, explicit return types, braced `if`/`else`, minimal public API, comments only where non-obvious.
- **Docs**: Every **public** renamed method on the builder (and any renamed document-builder hook) has updated JSDoc.
- **Tests**: Renamed APIs covered by existing **Vitest** round-trip or equivalent; add/adjust tests only if behavior boundaries change (they should not).
- **CHANGELOG**: User-visible **@ngx-smz/ui-spec** breaking renames documented in root **CHANGELOG.md** (concise migration list: old → new), Principle VIII.
- **CI / path mappings**: No new path-mapped packages expected; if workflow `paths:` filters omit `ngx-smz-ui-spec` where they should fire on builder changes, align **`.github/workflows/e2e-demos.yml`** per Principle XI.
- **Commits**: Regular commits per successful stage or task group (Principle IX).

**Gate result (pre-research)**: **PASS** — refactor stays within ui-spec + docs + demos; no constitution exemption needed.

**Gate result (post-design, after `research.md`, `data-model.md`, `contracts/`, `quickstart.md`)**: **PASS** — design is rename-focused; testing/changelog expectations captured in **quickstart.md**; **Complexity Tracking** empty.

## Project Structure

### Documentation (this feature)

```text
specs/232-fluent-json-render-builder/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
│   └── json-render-element-builder-public-api.md
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
projects/ngx-smz-ui-spec/
├── src/lib/builders/
│   ├── json-render-element-builder.ts    # JsonRenderElementBuilder + factory
│   ├── ui-specification-document-builder.ts
│   └── builders-round-trip.spec.ts
├── src/public-api.ts
├── README.md
└── docs/references/skills/builder-code/SKILL.md

demo/ui-spec-demo/
└── src/app/pages/demos/ui-spec-ui-render/
    └── build-login-reference-specification.ts

.cursor/skills/builder-code/SKILL.md
.github/                                    # copilot prompts / agents if they reference method names
```

**Structure Decision**: Implementation is confined to **`ngx-smz-ui-spec` builders**, **public-api** (exports unchanged unless factory is renamed—see **research.md**), **consumer demo** above, **skills** (two mirrored paths), and **CHANGELOG**; no new packages.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |
