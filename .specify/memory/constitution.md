<!--
  Sync Impact Report
  Version change: 1.1.0 → 2.0.0 (MAJOR: testing discipline redefined; TypeScript/style
    and changelog rules added; removed “lib without tests” exception)
  Modified principles:
    - II. Preserve Behavior (Lib Without Tests) → removed (superseded by V. Automated Testing)
    - V. Quality Gates → expanded (zero ESLint warnings; Vitest/Playwright)
    - Additional Constraints → merged into principles and workflow
  Added sections/principles:
    - II. ESLint Alignment and Zero Warnings
    - III. TypeScript Style and API Surface
    - IV. Documentation of Public API
    - V. Automated Testing (Vitest, Playwright)
    - VIII. Changelog for Published Packages
  Renumbered: former III–IV → VI–VII; former V–VI split/expanded into VIII–X.
  Templates:
    plan-template.md ✅ (Constitution Check gates updated)
    spec-template.md ✅ (engineering / test alignment note)
    tasks-template.md ✅ (tests mandatory for lib work; Vitest/Playwright)
    .cursor/commands/*.md ✅ (no outdated agent-specific refs found)
  Follow-up TODOs: None
-->

# ng-smz Constitution

## Core Principles

### I. Library-First

The published libraries **@ngx-smz/core** (source: `projects/ngx-smz-ui`) and **@ngx-smz/layout** (source: `projects/ngx-smz-ui-layout`) are the primary quality scope of the workspace. Work MUST prioritize correctness, API clarity, and maintainability in those packages. Consumer applications (e.g. **demos**) MUST be used to validate integration and compatibility when a change affects library behavior or contracts, unless a feature spec explicitly narrows validation scope.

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

Regressions in **@ngx-smz/core** and **@ngx-smz/layout** MUST be prevented by appropriate unit tests (and E2E when validating user-facing flows), in addition to build and consumer validation where applicable.

**Rationale**: Replacing reliance on “no test suite” with mandated tools gives repeatable guarantees and aligns with the zero-warning and clean-code principles.

### VI. Public API Stability

Public exports and contracts of **@ngx-smz/core** and **@ngx-smz/layout** MUST NOT break without a deliberate version and migration story. Function signatures, exported types, and public parameters MUST remain compatible with current consumer usage in scope (e.g. **demos**), except in major releases with documented breaking changes.

### VII. Simplicity and Maintainability

Prefer minimal solutions that are easy to maintain; avoid unnecessary abstraction. Code MUST stay readable and evolvable. Refactors or additions that increase complexity without explicit spec need MUST be avoided. YAGNI applies: no speculative infrastructure.

### VIII. Changelog for Published Packages

The repository root **CHANGELOG.md** MUST stay current with the latest additions, changes, and fixes affecting **@ngx-smz/core** and **@ngx-smz/layout**. Entries MUST be concise and objective (factual, user-facing deltas), not marketing copy. When both packages ship in the same release line, the changelog MUST make it clear what applies to which package where it differs.

### IX. Regular Commits

Commits MUST be made regularly during development: after successful stages (build/lint/tests as applicable) or per task or logical group of tasks. Long periods without commits are avoided to support review, rollback, and traceability.

### X. Quality Gates

Before work is considered complete:

- ESLint on the affected scope MUST report **zero problems** (errors and warnings).
- TypeScript build for affected projects MUST succeed.
- Relevant **Vitest** and **Playwright** suites MUST pass when tests exist for the change.
- Changes to **@ngx-smz/core** or **@ngx-smz/layout** MUST update **CHANGELOG.md** when the change is user-visible or version-worthy, per Principle VIII.
- Library changes MUST be validated via at least one consumer build/run (e.g. **demos**) when behavior or public API is touched, unless the spec documents a narrower validation.

## Additional Constraints

- **Stack**: TypeScript and Angular at workspace versions; ESLint as configured; unit testing with Vitest; E2E with Playwright.
- **Validation scope**: Which consumer app counts as reference (e.g. **demos** only) MAY be specified per feature spec or plan; **overview** and **playground** MAY be excluded by team decision if documented.

## Development Workflow

- Features follow `spec.md` and `plan.md` when present; success criteria and clarifications MUST be respected.
- Plans MUST record Constitution Check gates before design work proceeds (see plan template).
- Library work MUST comply with Principles II through X as applicable to the change before merge.
- Commits follow Principle IX.

## Governance

- This constitution takes precedence over ad hoc practice when they conflict; exceptions MUST be documented and justified (e.g. in plan Complexity Tracking).
- Amendments require: documented change, semantic version bump of this document (MAJOR for incompatible principle removal/redefinition; MINOR for new material guidance; PATCH for wording only), and updated **Last Amended** date.
- PR review and feature planning MUST verify compliance; added complexity MUST be justified.

**Version**: 2.0.0 | **Ratified**: 2026-03-04 | **Last Amended**: 2026-03-23
