<!--
  Sync Impact Report
  Version change: 2.3.0 → 2.4.0 (MINOR: new Principle XIII—@ngx-smz/ui-spec must not reference other
    workspace library projects; Principle I/V/VI/VIII/X cross-references updated; templates updated)
  Modified principles:
    - I. Library-First → includes @ngx-smz/ui-spec in primary scope; points to XIII
    - V. Automated Testing → regression scope includes @ngx-smz/ui-spec
    - VI. Public API Stability → includes @ngx-smz/ui-spec
    - VIII. Changelog → includes @ngx-smz/ui-spec
    - X. Quality Gates → includes @ngx-smz/ui-spec; references XIII for package.json edges
  Added sections:
    - XIII. @ngx-smz/ui-spec Isolation from Workspace Libraries
  Removed sections: None
  Templates requiring updates:
    - ✅ .specify/templates/plan-template.md (Constitution Check)
    - ✅ .specify/templates/spec-template.md (Engineering alignment)
    - ✅ .specify/templates/tasks-template.md (constitution note)
  Follow-up TODOs: None
-->

# ng-smz Constitution

## Core Principles

### I. Library-First

The published libraries **@ngx-smz/core** (source: `projects/ngx-smz-ui`), **@ngx-smz/layout** (source: `projects/ngx-smz-ui-layout`), **@ngx-smz/ui-spec** (source: `projects/ngx-smz-ui-spec`), **@ngx-smz/ui-spec-render** (source: `projects/ngx-smz-ui-spec-render`), and **@ngx-smz/ui-spec-host** (source: `projects/ngx-smz-ui-spec-host`) are the primary quality scope of the workspace. Work MUST prioritize correctness, API clarity, and maintainability in those packages. Consumer applications (e.g. **demos**, **demo/ui-spec-demo**) MUST be used to validate integration and compatibility when a change affects library behavior or contracts, unless a feature spec explicitly narrows validation scope.

**@ngx-smz/ui-spec** MUST remain free of imports and package-level dependencies on other workspace libraries (see **Principle XIII**).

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

Regressions in **@ngx-smz/core**, **@ngx-smz/layout**, **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, and **@ngx-smz/ui-spec-host** MUST be prevented by appropriate unit tests (and E2E when validating user-facing flows), in addition to build and consumer validation where applicable.

**Rationale**: Replacing reliance on “no test suite” with mandated tools gives repeatable guarantees and aligns with the zero-warning and clean-code principles.

### VI. Public API Stability

Public exports and contracts of **@ngx-smz/core**, **@ngx-smz/layout**, **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, and **@ngx-smz/ui-spec-host** MUST NOT break without a deliberate version and migration story. Function signatures, exported types, and public parameters MUST remain compatible with current consumer usage in scope (e.g. **demos**), except in major releases with documented breaking changes.

### VII. Simplicity and Maintainability

Prefer minimal solutions that are easy to maintain; avoid unnecessary abstraction. Code MUST stay readable and evolvable. Refactors or additions that increase complexity without explicit spec need MUST be avoided. YAGNI applies: no speculative infrastructure.

### VIII. Changelog for Published Packages

User-visible additions, changes, and fixes MUST be recorded in the appropriate changelog file:

- **@ngx-smz/core** → `projects/ngx-smz-ui/CHANGELOG.md`
- **@ngx-smz/layout** → `projects/ngx-smz-ui-layout/CHANGELOG.md`
- **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, **@ngx-smz/ui-spec-host**, plus demos/tooling that ships with those features → repository root **`CHANGELOG.md`** (workspace index; same file MUST stay current for those packages when they have unreleased or version-tagged entries there).

Entries MUST be concise and objective (factual, user-facing deltas), not marketing copy. When multiple packages change in one effort, each affected changelog MUST be updated. Older monolithic history is preserved in **`docs/CHANGELOG-legacy-unified.md`** for lookup only; **do not** append new releases there.

### IX. Regular Commits

Commits MUST be made regularly during development: after successful stages (build/lint/tests as applicable) or per task or logical group of tasks. Long periods without commits are avoided to support review, rollback, and traceability.

### X. Quality Gates

Before work is considered complete:

- ESLint on the affected scope MUST report **zero problems** (errors and warnings).
- TypeScript build for affected projects MUST succeed.
- Relevant **Vitest** and **Playwright** suites MUST pass when tests exist for the change.
- Changes to **@ngx-smz/core** MUST update **`projects/ngx-smz-ui/CHANGELOG.md`**; **@ngx-smz/layout** MUST update **`projects/ngx-smz-ui-layout/CHANGELOG.md`**; **@ngx-smz/ui-spec** / **@ngx-smz/ui-spec-render** / **@ngx-smz/ui-spec-host** (and related demos/tooling notes) MUST update the root **`CHANGELOG.md`** when the change is user-visible or version-worthy, per Principle VIII.
- Changes to **@ngx-smz/ui-spec** MUST NOT add workspace library imports or local package dependencies (per **Principle XIII**).
- Library changes MUST be validated via at least one consumer build/run (e.g. **demos**) when behavior or public API is touched, unless the spec documents a narrower validation.
- If a change introduces or moves **demos** (or another consumer) dependencies on path-mapped `dist/` libraries, merge-blocking CI that builds or serves those apps MUST be updated per Principle XI.
- **Static typing (Principle XII)**: Changes MUST meet the **change acceptance** criteria in Principle XII—unsafe assertions avoided, known structures not left as `unknown` without boundary justification, build-time validation improved or preserved, runtime behavior preserved except where correctness requires otherwise.

### XI. CI and Path-Mapped Workspace Libraries

Root **tsconfig.json** maps published package names (e.g. **@ngx-smz/core**, **@ngx-smz/layout**, **@ngx-smz/ui-spec-render**, **@ngx-smz/ui-spec-host**) to **`dist/<build-output>`**. A fresh checkout and CI have **no** `dist/` until the corresponding **`ng build`** targets run; `ng serve` and Playwright **cannot** resolve those imports otherwise.

- **Build order**: Libraries MUST be built respecting **peer and import order** (e.g. **ngx-smz-ui** before **ngx-smz-ui-spec-render** before **ngx-smz-ui-spec-host** when both are consumed). Feature **quickstart** / **plan** notes MUST document order when non-obvious.
- **Merge-blocking pipelines**: Any workflow that runs **demos** (or another app using those path mappings)—including **E2E Demos (Playwright)**—MUST include a step that builds **every** path-mapped library **demos** imports, in order, before starting the dev server or E2E.
- **When adding or changing path-mapped packages**: Authors MUST update **`.github/workflows/e2e-demos.yml`** (or successor) **build** commands and **`paths:`** filters so CI runs when that library changes and pre-builds stay complete.

### XII. Static Type Safety and Honest Contracts

Code MUST NOT use TypeScript to **silence** the type checker when a correct contract can be expressed.

1. **Do not bypass the compiler with unsafe assertions.** The following (and similar patterns used mainly to suppress errors) are **forbidden** unless documented and justified in **Complexity Tracking** with a migration path:
   - `as any`
   - `as unknown`
   - `as unknown as SomeType` (double assertion)

   Type errors MUST be resolved by fixing the **actual contract**—for example explicit types and interfaces, precise function signatures, generics, type guards, discriminated unions, adapter or mapper functions, or intermediate typed variables—not by asserting around them.

   **Note**: Sound narrowing after a proper type guard, or language features such as **`satisfies`** to validate object shapes while preserving literal inference, are **not** “unsafe assertions” in the sense above. Unsound casts remain forbidden.

2. **Do not type known structures as `unknown`.** If a value has a known or inferable structure, it MUST NOT be typed as `unknown`. This applies especially to:
   - specification objects
   - configuration objects
   - UI definition objects
   - schema-like object literals

   These MUST use types that allow the compiler to validate them at build time.

3. **Use `unknown` only when the value is truly unknown.** `unknown` is allowed at real boundaries (e.g. external or untrusted input before validation). When `unknown` is used, values MUST be **narrowed safely** before use (type guards, validators, discriminated unions).

4. **Prefer real typing over assertions.** Prefer explicit types and interfaces, precise function signatures, generics, type guards, discriminated unions, and **`satisfies`** when shape validation should preserve literal types. Do not use assertions when the type can be expressed correctly.

**Relationship to Principle III**: Principle III governs **style** (modifiers, return types, bracing, minimal public API). Principle XII governs **honest static contracts** and **forbidden bypass patterns**.

**Change acceptance**

A change that touches TypeScript in scope is acceptable only if:

- unsafe assertions are avoided (per §1);
- known structures are no longer typed as `unknown` except at genuine boundaries (per §2–3);
- build-time type validation is **improved** or at least **not weakened**;
- **runtime behavior** is **preserved** except where a change is **required for correctness** (such cases MUST be documented).

**Rationale**: Unsafe assertions and unnecessary `unknown` hide defects; boundaries must stay explicit so static analysis and runtime validation align.

### XIII. @ngx-smz/ui-spec Isolation from Workspace Libraries

The **@ngx-smz/ui-spec** package (`projects/ngx-smz-ui-spec`) MUST NOT reference any other **workspace library project** in this repository.

1. **TypeScript**: Source under `projects/ngx-smz-ui-spec/` MUST NOT `import` or `export` from path-mapped workspace packages (e.g. `@ngx-smz/ui-spec-render`, `@ngx-smz/ui-spec-host`, `@ngx-smz/core`, `@ngx-smz/layout`, or other `projects/*` libraries). Canonical specification types and protocol vocabulary (e.g. element kind unions, predicates used by validation) MUST be defined **inside** this package.

2. **Package manifest**: `projects/ngx-smz-ui-spec/package.json` MUST NOT list other **local** workspace packages in `dependencies`, `peerDependencies`, or `devDependencies` (including `file:`, `workspace:`, or sibling path references). **Published** npm dependencies only (e.g. `@angular/core`, `tslib`) are allowed.

3. **Downstream direction**: **@ngx-smz/ui-spec-render** and **@ngx-smz/ui-spec-host** MAY depend on **@ngx-smz/ui-spec**; the reverse is forbidden. **@ngx-smz/ui-spec** MUST NOT depend on render or host.

**Relationship to Principle XI**: Build order still requires **ngx-smz-ui-spec** to be built before libraries that depend on it; Principle XIII does not change that—it forbids **ui-spec** from importing downstream packages.

**Rationale**: The specification contract must stay acyclic and owned by a single package; mixing edges would invite circular dependencies, obscure ownership of protocol types, and complicate consumers that only need validation and authoring APIs.

## Additional Constraints

- **Stack**: TypeScript and Angular at workspace versions; ESLint as configured; unit testing with Vitest; E2E with Playwright.
- **Validation scope**: Which consumer app counts as reference (e.g. **demos** only) MAY be specified per feature spec or plan; **overview** and **playground** MAY be excluded by team decision if documented.

## Development Workflow

- Features follow `spec.md` and `plan.md` when present; success criteria and clarifications MUST be respected.
- Plans MUST record Constitution Check gates before design work proceeds (see plan template).
- Library work MUST comply with Principles II through XIII as applicable to the change before merge.
- Commits follow Principle IX.

## Governance

- This constitution takes precedence over ad hoc practice when they conflict; exceptions MUST be documented and justified (e.g. in plan Complexity Tracking).
- Amendments require: documented change, semantic version bump of this document (MAJOR for incompatible principle removal/redefinition; MINOR for new material guidance; PATCH for wording only), and updated **Last Amended** date.
- PR review and feature planning MUST verify compliance; added complexity MUST be justified.

**Version**: 2.4.0 | **Ratified**: 2026-03-04 | **Last Amended**: 2026-03-28
