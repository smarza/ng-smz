<!--
  Sync Impact Report
  Version change: 2.1.0 → 2.2.0 (MINOR: @ngx-smz/ui-spec-host in library scope alongside
    @ngx-smz/ui-spec-render; replaces legacy @ngx-smz/json-render / @ngx-smz/ui-render naming)
  Modified principles:
    - I. Library-First → includes @ngx-smz/ui-spec-host
    - V. Automated Testing → regressions include @ngx-smz/ui-spec-host
    - VI. Public API Stability → includes @ngx-smz/ui-spec-host
    - VIII. Changelog → includes @ngx-smz/ui-spec-host
    - X. Quality Gates → changelog scope includes @ngx-smz/ui-spec-host
    - XI. CI/path mappings → examples include ngx-smz-ui-spec-host
  Removed sections: None
  Templates: unchanged (no constitution version strings in templates)
  Follow-up TODOs: None
-->

# ng-smz Constitution

## Core Principles

### I. Library-First

The published libraries **@ngx-smz/core** (source: `projects/ngx-smz-ui`), **@ngx-smz/layout** (source: `projects/ngx-smz-ui-layout`), **@ngx-smz/ui-spec-render** (source: `projects/ngx-smz-ui-spec-render`), and **@ngx-smz/ui-spec-host** (source: `projects/ngx-smz-ui-spec-host`) are the primary quality scope of the workspace. Work MUST prioritize correctness, API clarity, and maintainability in those packages. Consumer applications (e.g. **demos**, **demo/ui-spec-demo**) MUST be used to validate integration and compatibility when a change affects library behavior or contracts, unless a feature spec explicitly narrows validation scope.

### II. ESLint Alignment and Zero Warnings

All TypeScript code in scope MUST comply with the workspace ESLint configuration. The policy is **zero warnings**: no suppressed or ignored violations to merge known problems. ESLint rules are not relaxed to hide defects; code MUST be changed to satisfy rules. “Clean code” here means readable, intention-revealing structure that passes lint with no warnings.

**Rationale**: A single warning policy keeps quality visible and prevents gradual erosion of standards.

### III. TypeScript Style and API Surface

- **Access modifiers**: Class members and methods MUST use explicit `public`, `private`, or `protected`. Default visibility is not relied upon.
- **Return types**: Functions and methods MUST declare explicit return types (including `void` where applicable).
- **Control flow**: Every `if`, `else if`, and `else` MUST use braced bodies (no single-line unbraced conditionals).
- **Comments**: Comments MUST appear only where they add non-obvious value (e.g. invariants, non-trivial algorithms, public contract nuances). Obvious code MUST NOT be commented.
- **Visibility by default**: Methods and fields MUST be `private` or `protected` unless there is a clear need to expose them as part of the public API. The public surface MUST stay minimal.

**Rationale**: Explicit modifiers and return types improve refactoring safety and API clarity; braces and minimal public API reduce bugs and accidental coupling.

### IV. Documentation of Public API

Every **public** method, property, or exported function that is part of the library’s supported API MUST have concise documentation written for humans: short, clear sentences (JSDoc or equivalent as used in the repo). Private and protected members do not require doc comments unless they encode non-obvious behavior worth preserving for maintainers.

### V. Automated Testing

- **Unit tests** MUST use **Vitest** for new and maintained test code in this workspace, unless a legacy area is explicitly exempted in a plan with justification and migration path.
- **End-to-end tests** MUST use **Playwright** for E2E coverage.

Regressions in **@ngx-smz/core**, **@ngx-smz/layout**, **@ngx-smz/ui-spec-render**, and **@ngx-smz/ui-spec-host** MUST be prevented by appropriate unit tests (and E2E when validating user-facing flows), in addition to build and consumer validation where applicable.

**Rationale**: Replacing reliance on “no test suite” with mandated tools gives repeatable guarantees and aligns with the zero-warning and clean-code principles.

### VI. Public API Stability

Public exports and contracts of **@ngx-smz/core**, **@ngx-smz/layout**, **@ngx-smz/ui-spec-render**, and **@ngx-smz/ui-spec-host** MUST NOT break without a deliberate version and migration story. Function signatures, exported types, and public parameters MUST remain compatible with current consumer usage in scope (e.g. **demos**), except in major releases with documented breaking changes.

### VII. Simplicity and Maintainability

Prefer minimal solutions that are easy to maintain; avoid unnecessary abstraction. Code MUST stay readable and evolvable. Refactors or additions that increase complexity without explicit spec need MUST be avoided. YAGNI applies: no speculative infrastructure.

### VIII. Changelog for Published Packages

The repository root **CHANGELOG.md** MUST stay current with the latest additions, changes, and fixes affecting **@ngx-smz/core**, **@ngx-smz/layout**, **@ngx-smz/ui-spec-render**, and **@ngx-smz/ui-spec-host**. Entries MUST be concise and objective (factual, user-facing deltas), not marketing copy. When packages ship in the same release line, the changelog MUST make it clear what applies to which package where it differs.

### IX. Regular Commits

Commits MUST be made regularly during development: after successful stages (build/lint/tests as applicable) or per task or logical group of tasks. Long periods without commits are avoided to support review, rollback, and traceability.

### X. Quality Gates

Before work is considered complete:

- ESLint on the affected scope MUST report **zero problems** (errors and warnings).
- TypeScript build for affected projects MUST succeed.
- Relevant **Vitest** and **Playwright** suites MUST pass when tests exist for the change.
- Changes to **@ngx-smz/core**, **@ngx-smz/layout**, **@ngx-smz/ui-spec-render**, or **@ngx-smz/ui-spec-host** MUST update **CHANGELOG.md** when the change is user-visible or version-worthy, per Principle VIII.
- Library changes MUST be validated via at least one consumer build/run (e.g. **demos**) when behavior or public API is touched, unless the spec documents a narrower validation.
- If a change introduces or moves **demos** (or another consumer) dependencies on path-mapped `dist/` libraries, merge-blocking CI that builds or serves those apps MUST be updated per Principle XI.

### XI. CI and Path-Mapped Workspace Libraries

Root **tsconfig.json** maps published package names (e.g. **@ngx-smz/core**, **@ngx-smz/layout**, **@ngx-smz/ui-spec-render**, **@ngx-smz/ui-spec-host**) to **`dist/<build-output>`**. A fresh checkout and CI have **no** `dist/` until the corresponding **`ng build`** targets run; `ng serve` and Playwright **cannot** resolve those imports otherwise.

- **Build order**: Libraries MUST be built respecting **peer and import order** (e.g. **ngx-smz-ui** before **ngx-smz-ui-spec-render** before **ngx-smz-ui-spec-host** when both are consumed). Feature **quickstart** / **plan** notes MUST document order when non-obvious.
- **Merge-blocking pipelines**: Any workflow that runs **demos** (or another app using those path mappings)—including **E2E Demos (Playwright)**—MUST include a step that builds **every** path-mapped library **demos** imports, in order, before starting the dev server or E2E.
- **When adding or changing path-mapped packages**: Authors MUST update **`.github/workflows/e2e-demos.yml`** (or successor) **build** commands and **`paths:`** filters so CI runs when that library changes and pre-builds stay complete.

## Additional Constraints

- **Stack**: TypeScript and Angular at workspace versions; ESLint as configured; unit testing with Vitest; E2E with Playwright.
- **Validation scope**: Which consumer app counts as reference (e.g. **demos** only) MAY be specified per feature spec or plan; **overview** and **playground** MAY be excluded by team decision if documented.

## Development Workflow

- Features follow `spec.md` and `plan.md` when present; success criteria and clarifications MUST be respected.
- Plans MUST record Constitution Check gates before design work proceeds (see plan template).
- Library work MUST comply with Principles II through XI as applicable to the change before merge.
- Commits follow Principle IX.

## Governance

- This constitution takes precedence over ad hoc practice when they conflict; exceptions MUST be documented and justified (e.g. in plan Complexity Tracking).
- Amendments require: documented change, semantic version bump of this document (MAJOR for incompatible principle removal/redefinition; MINOR for new material guidance; PATCH for wording only), and updated **Last Amended** date.
- PR review and feature planning MUST verify compliance; added complexity MUST be justified.

**Version**: 2.2.0 | **Ratified**: 2026-03-04 | **Last Amended**: 2026-03-26
