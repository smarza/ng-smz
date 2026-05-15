# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: [e.g., Python 3.11, Swift 5.9, Rust 1.75 or NEEDS CLARIFICATION]  
**Primary Dependencies**: [e.g., FastAPI, UIKit, LLVM or NEEDS CLARIFICATION]  
**Storage**: [if applicable, e.g., PostgreSQL, CoreData, files or N/A]  
**Testing**: [e.g., pytest, XCTest, cargo test or NEEDS CLARIFICATION]  
**Target Platform**: [e.g., Linux server, iOS 15+, WASM or NEEDS CLARIFICATION]
**Project Type**: [e.g., library/cli/web-service/mobile-app/compiler/desktop-app or NEEDS CLARIFICATION]  
**Performance Goals**: [domain-specific, e.g., 1000 req/s, 10k lines/sec, 60 fps or NEEDS CLARIFICATION]  
**Constraints**: [domain-specific, e.g., <200ms p95, <100MB memory, offline-capable or NEEDS CLARIFICATION]  
**Scale/Scope**: [domain-specific, e.g., 10k users, 1M LOC, 50 screens or NEEDS CLARIFICATION]

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Align with `.specify/memory/constitution.md` (ng-smz). Typical gates:

- **Library-first**: If the change touches **@ngx-smz/core**, **@ngx-smz/layout**, **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, or **@ngx-smz/ui-spec-host**, scope and validation include those packages and a consumer app (e.g. **demos**) when behavior or public API changes.
- **@ngx-smz/ui-spec isolation (Principle XIII)**: Work in `projects/ngx-smz-ui-spec/` MUST NOT add imports from or package-level dependencies on other workspace libraries; protocol types stay in **@ngx-smz/ui-spec**; render/host depend on ui-spec, not vice versa.
- **ESLint**: Zero warnings/errors on affected TypeScript; no rule relaxations to hide issues.
- **TypeScript style**: Explicit `public`/`private`/`protected`, explicit return types, braced `if`/`else`, minimal public API, comments only where non-obvious.
- **Static typing (Principle XII)**: No unsafe `as any` / `as unknown` / double assertions to silence errors; do not type known spec/config/UI schema literals as `unknown`; use `unknown` only at real boundaries with safe narrowing; prefer real contracts (`satisfies`, guards, unions, generics). Runtime behavior preserved except documented correctness fixes.
- **Docs**: Public API additions/changes have short, human-readable documentation.
- **Tests**: New or changed behavior covered by **Vitest** (unit); user journeys by **Playwright** (E2E) when applicable. Note any legacy exemption in Complexity Tracking.
- **CHANGELOG**: User-visible **@ngx-smz/core** → `projects/ngx-smz-ui/CHANGELOG.md`; **@ngx-smz/layout** → `projects/ngx-smz-ui-layout/CHANGELOG.md`; **@ngx-smz/ui-spec** / **@ngx-smz/ui-spec-render** / **@ngx-smz/ui-spec-host** (and related workspace notes) → root `CHANGELOG.md` (concise, objective).
- **CI / path mappings**: If **demos** (or merge-blocking E2E) gains a new dependency on a path-mapped `dist/` library, **`.github/workflows/e2e-demos.yml`** build steps and `paths:` filters MUST be updated (see constitution Principle XI).
- **Commits**: Regular commits per successful stage or task group.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
# [REMOVE IF UNUSED] Option 1: Single project (DEFAULT)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

# [REMOVE IF UNUSED] Option 2: Web application (when "frontend" + "backend" detected)
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/

# [REMOVE IF UNUSED] Option 3: Mobile + API (when "iOS/Android" detected)
api/
└── [same as backend above]

ios/ or android/
└── [platform-specific structure: feature modules, UI flows, platform tests]
```

**Structure Decision**: [Document the selected structure and reference the real
directories captured above]

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
