# Feature Specification: Scoped static typing hardening (demo + ui-spec packages)

**Feature Branch**: `234-scoped-type-safety`  
**Created**: 2026-03-28  
**Status**: Draft  
**Input**: User description: "Improve TypeScript type safety in demo, ngx-smz-ui-spec, ngx-smz-ui-spec-host, and ngx-smz-ui-spec-render only: remove compiler-bypass patterns and replace inappropriate `unknown` where shapes are known."

## Clarifications

### Session 2026-03-28

- Q: For this feature, what does in-scope **“demo”** mean under the repository’s top-level `demo/` folder? → A: In-scope **demo** is **`demo/ui-spec-demo/`** only (Angular app `ui-spec-demo`). **`demo/ui-spec-demo-api/`** and any other siblings under `demo/` are **out of scope** for this TypeScript typing initiative.

## Engineering alignment *(workspace)*

When implementation touches **@ngx-smz/ui-spec**, **@ngx-smz/ui-spec-render**, **@ngx-smz/ui-spec-host**, or **`demo/ui-spec-demo`**, specifications and acceptance criteria MUST remain consistent with `.specify/memory/constitution.md`: ESLint zero warnings, TypeScript visibility/return-type/bracing rules (Principle III), **honest static contracts** without unsafe assertions or unnecessary `unknown` on known shapes (Principle XII), **Vitest** for unit tests, **Playwright** for E2E where applicable, public API documentation, **CHANGELOG.md** updates for user-visible library changes, and CI/path-mapping updates when **demos** or E2E depends on new `dist/` builds (Principle XI).

## Problem statement

**Primary audience**: library maintainers and integrators who author or consume UI specifications and renderer contracts in the scoped packages—not end users of rendered screens.

The scoped areas rely on **static analysis** to catch mistakes (invalid literals, wrong discriminators, bad props shapes, missing fields, incompatible nested definitions) **before** runtime. Today, **unsafe type assertions** and **over-broad `unknown` annotations** suppress or bypass that analysis. Values that are **already known or inferable** in code are still treated as opaque, which hides defects that should fail during the normal build.

This work does **not** question every use of `unknown`: at true system boundaries (e.g. deserialized JSON), `unknown` plus narrowing remains appropriate.

## Motivation

- **Safety**: Reduce preventable bugs by letting the type checker enforce contracts where the team already knows the shape.
- **Reviewability**: Replacing assertions with explicit types, guards, or `satisfies`-style checks makes intent obvious in code review.
- **Incremental adoption**: Prefer localized, low-risk changes over sweeping rewrites so migrations stay easy to review and bisect.

## Scope

### In scope *(only)*

- **`demo/ui-spec-demo/`** (Angular workspace project **`ui-spec-demo`**—the only in-scope path under the top-level `demo/` folder).
- **`ngx-smz-ui-spec`** (`projects/ngx-smz-ui-spec`).
- **`ngx-smz-ui-spec-host`** (`projects/ngx-smz-ui-spec-host`).
- **`ngx-smz-ui-spec-render`** (`projects/ngx-smz-ui-spec-render`).

### Out of scope

- **All other** projects, libraries, apps, shared packages, and unrelated repository areas (including but not limited to **@ngx-smz/core**, **@ngx-smz/layout**, **`projects/demos`**, **`demo/ui-spec-demo-api/`**, and any app or tree not listed under In scope).
- **Weakening** compiler or lint settings to “make builds green.”
- **Blind replacement** of `unknown` with `any`.
- **Unrelated** refactors (style-only churn, opportunistic API redesign).
- **Public API changes** unless there is a **clear type-contract defect**; when a change is required, it must be documented with migration notes per constitution.

## Survey and classification *(what to find)*

Within the in-scope trees, identify and record:

1. **Unsafe type assertions**, including:
   - `value as unknown`
   - `value as any`
   - `value as unknown as SomeType` (double assertion)
   - Other assertions whose main purpose is to silence the compiler.

2. **Inappropriate `unknown`**, including:
   - Explicit `: unknown` on values with known or inferable structure.
   - Variables, constants, return types, and intermediates typed `unknown` without a genuine “opaque at this layer” need.

3. **Root-cause tags** *(each occurrence should be classified)*:
   - Missing or incorrect type definitions.
   - Generic type mismatch.
   - Weak API contract.
   - Incomplete domain model.
   - Missing discriminated union.
   - Missing type guard.
   - Nullable/optional handling issue.
   - Incorrect inference.
   - Placeholder typing that became permanent.
   - Configuration/spec/schema-like objects typed as `unknown` despite a known contract.

## Categories of unsafe assertions *(taxonomy)*

| Category | Description | Preferred direction |
|----------|-------------|----------------------|
| Double assertion (`as unknown as T`) | Erases all checking between steps | Replace with proper typing, generics, or validated mapping at the boundary |
| `as any` | Disables checking entirely | Remove; use typed surface, narrow, or small adapter |
| Plain `as unknown` | Often used to force assignment | Narrow, or type the source |
| Assertion to satisfy library signature | Mismatch between caller and API | Fix signature, overload, or generic parameter |
| Assertion on spec/config literals | Hides invalid literals and keys | Use contract type + `satisfies` or equivalent where literals must stay precise |

## Categories of inappropriate `unknown` usage *(taxonomy)*

| Category | Description | Preferred direction |
|----------|-------------|----------------------|
| Spec/document trees | UI spec maps, element maps, known protocol shapes | Use document/element contract types; `satisfies` for literals |
| Renderer/catalog data | Known kind unions and props maps | Align with protocol types and discriminated unions |
| Internal helpers | “We’ll type it later” | Replace with concrete types or generics |
| True external boundary | JSON/network/file content before validation | Keep `unknown`; validate then narrow |

## Migration strategy

1. **Inventory**: Search in-scope paths only; log file + pattern + root-cause tag (lightweight table or checklist in planning artifacts is sufficient).
2. **Prioritize fixes** *(strict order)*:
   1. Double assertions (`as unknown as X`).
   2. `as any`.
   3. Explicit `: unknown` on known object literals and spec/config-like structures.
   4. Plain `as unknown`.
   5. Other assertion-based compiler bypasses.
3. **Techniques** *(pick the smallest that works)*:
   - Proper annotations and improved signatures.
   - Generics and conditional types where they reduce duplication safely.
   - Type guards and runtime narrowing at real boundaries.
   - Discriminated unions for variant shapes.
   - Adapter or mapper functions at boundaries.
   - Intermediate typed variables to clarify flow.
   - For literals that must retain precise literal types, prefer **`satisfies`** (or equivalent) against the intended contract type.
4. **Preserve behavior**: Runtime behavior MUST stay the same unless a change is **required for correctness** (document such cases explicitly).
5. **Incremental delivery**: Small PR-sized steps; repeated patterns may justify shared helpers or types in the same package.
6. **Public API**: Prefer preserving stable exports; if a typing defect forces an API adjustment, document rationale, migration, and changelog impact.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Build catches invalid specification shapes (Priority: P1)

As a developer authoring UI specification documents in scoped code, I want structurally invalid specifications (including bad element type literals and incompatible nested shapes) to be rejected during the normal development build when those structures are expressed with known contracts, so that mistakes do not rely on manual review or runtime-only failures.

**Why this priority**: Directly addresses the stated goal—restore static checking for known shapes.

**Independent Test**: In a branch that introduces stricter typing for a reference spec object, introducing an invalid element type or props shape in that object fails the build before tests run, while valid specs still build.

**Acceptance Scenarios**:

1. **Given** a specification object that is intended to conform to the protocol document model, **When** a developer introduces an invalid element type literal or discriminator that the contract excludes, **Then** the development build fails with a clear diagnostic pointing at the offending code.
2. **Given** the same object with only valid protocol values, **When** the project is built, **Then** the build succeeds and runtime behavior matches the pre-change baseline.

---

### User Story 2 - Boundaries stay honest (Priority: P1)

As an integrator passing data into the host or renderer, I want truly external payloads to remain explicitly untrusted until validated, so that we do not fake safety with assertions.

**Why this priority**: Prevents “type theater” that could mask invalid runtime data.

**Independent Test**: Code paths that accept only pre-validated structures are typed accordingly; paths that accept arbitrary payloads use `unknown` (or equivalent) until a guard or validator runs.

**Acceptance Scenarios**:

1. **Given** a deserialization or boundary entry point in scope, **When** data has not been validated, **Then** it is not silently asserted into a concrete type without an explicit narrowing or validation step.

---

### User Story 3 - Reviewable, documented fixes (Priority: P2)

As a maintainer reviewing changes, I want each non-trivial fix to state why the old pattern was unsafe and why the replacement is safer, and whether the fix is final or an intermediate step.

**Why this priority**: Keeps incremental migration understandable and avoids permanent “temporary” hacks.

**Independent Test**: Pull requests list rationale for each cluster of changes or reference a short appendix in the plan/tasks doc.

**Acceptance Scenarios**:

1. **Given** a change that removes an assertion or strengthens a type, **When** the PR is reviewed, **Then** the rationale and final vs interim status are findable without archaeology.

---

### User Story 4 - Scoped analysis only (Priority: P2)

As a release owner, I want assurance that analysis and code changes stayed within the four named areas so that unrelated packages are not accidentally churned.

**Why this priority**: Matches explicit non-goals and reduces merge risk.

**Independent Test**: Repository diff for the feature touches only paths under the agreed roots (see Scope).

**Acceptance Scenarios**:

1. **Given** the completed migration, **When** file ownership is checked, **Then** no unintended projects receive refactors solely for this initiative.

---

### Edge Cases

- **Generics that are legitimately wide**: If a function must accept arbitrary records for a non-ui-spec reason, document why `unknown` or a generic bound remains correct.
- **Performance-sensitive hot paths**: Prefer localized types; avoid abstractions that harm tree-shaking or bundle size without need.
- **Circular type dependencies**: May require intermediate types or `import type` splits; document if a follow-up is needed.
- **Third-party typings**: If upstream types are wrong, prefer local narrow wrappers over pervasive `as`.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Work MUST be limited to **`demo/ui-spec-demo/`**, **ngx-smz-ui-spec**, **ngx-smz-ui-spec-host**, and **ngx-smz-ui-spec-render** sources and their in-repo tests as needed for those packages—no broad repository sweep.
- **FR-002**: The team MUST **inventory** unsafe assertions and inappropriate `unknown` in those paths and classify each occurrence by root cause (using the taxonomy in this spec).
- **FR-003**: Implementations MUST **reduce or eliminate** unsafe assertions in scope using safer alternatives (stronger types, generics, guards, unions, adapters, `satisfies` on literals, etc.) per the migration strategy.
- **FR-004**: Values typed as `unknown` despite a known or inferable structure MUST be migrated to appropriate contracts unless they sit at a true validation boundary (FR-005).
- **FR-005**: At genuine external or pre-validation boundaries, data MAY remain `unknown` until explicitly narrowed or validated.
- **FR-006**: **Runtime behavior** MUST be preserved except where a behavioral change is **required for correctness**; such cases MUST be called out with rationale.
- **FR-007**: **Public APIs** MUST remain stable unless a typing defect forces a change; any such change MUST include documentation and migration guidance per workspace rules.
- **FR-008**: New helpers (types, guards, factories) MUST be introduced only when they **clearly** improve safety and readability; avoid speculative frameworks.
- **FR-009**: **Compiler and lint settings** MUST NOT be weakened to complete the migration.
- **FR-010**: **Replacing `unknown` with `any`** as a default tactic is forbidden; `any` may only appear where an existing standard explicitly requires it and with team-agreed containment—prefer not to introduce new `any`.
- **FR-011**: Each substantive fix or cluster MUST record **rationale** (why the old pattern was unsafe, why the new one is safer, final vs interim).

### Key Entities

- **Unsafe pattern instance**: A specific assertion or `unknown` usage with location, pattern kind, root-cause tag, and planned remediation.
- **Contract surface**: The types that represent UI specifications, element maps, protocol kinds, and host/renderer inputs—used to judge whether `unknown` is appropriate.
- **Boundary**: A place where data first enters trust (e.g. after JSON parse)—may keep `unknown` until validated.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: For the scoped packages and demo, **unsafe assertion count** (as defined in Survey) is **lower** than at baseline, trending toward **zero** except where documented as necessary with an approved interim strategy.
- **SC-002**: **Specification- and config-like literals** in scoped demo and libraries that represent known protocol shapes are **checked against their contracts** at build time such that representative mistakes (e.g. invalid element type token, wrong nested shape) **fail the build** before runtime.
- **SC-003**: **Default development build** (library + affected demo as defined in the plan) **completes successfully** on clean mainline inputs after changes.
- **SC-004**: **No intentional regression** in user-visible runtime behavior: existing flows in touched demos behave as before, verified by existing automated tests where present plus targeted manual checks for touched flows.
- **SC-005**: **Scope discipline**: Deliverables and merged diffs do not expand refactors beyond the four named areas without an explicit scope amendment.

*Verification notes*: “Build” and “static checking” are outcomes visible to developers integrating the packages; they intentionally describe developer-facing results rather than internal tool names, except where the feature’s subject is inherently static typing (aligned with stakeholder need for this initiative).

## Assumptions

- **“demo”** in this feature means **`demo/ui-spec-demo/`** only (Angular **`ui-spec-demo`**); it does **not** include **`demo/ui-spec-demo-api/`** or other folders under `demo/`.
- **Baseline metrics** for assertion counts can be captured from the first commit of the feature branch or a tagged pre-work snapshot.
- **Existing tests** may be sparse; success still requires build success and the stated static outcomes—adding minimal Vitest coverage for new guards is encouraged but scoped by the implementation plan.

## Risks and edge cases

| Risk | Mitigation |
|------|------------|
| Type changes ripple to consumers | Prefer `satisfies`, local aliases, and non-breaking API adjustments |
| Large blast radius if types are wrong | Incremental PRs; feature flags not required but small steps mandatory |
| False confidence at runtime | Keep `unknown` at real boundaries; pair static typing with validation where data is external |
| Merge conflicts on hot files | Prioritize high-value files early; communicate ownership |

## Deliverables

- This specification (problem, motivation, scope, taxonomies, migration strategy, acceptance criteria, risks).
- Implementation plan and tasks (via `/speckit.plan`) referencing prioritized patterns and any shared typing hotspots.
- Post-implementation: short summary of remaining interim steps (if any) and follow-up issues.

## Acceptance criteria *(summary checklist)*

- Unsafe assertions reduced or eliminated in **targeted projects only**.
- Inappropriate `unknown` on known shapes replaced with real contracts, except true boundaries.
- Code compiles; runtime behavior preserved except documented correctness fixes.
- Build-time checking catches classes of mistakes previously hidden (including representative invalid element type tokens in typed spec literals where applicable).
- New helpers only when justified; each fix documents rationale and final vs interim status.
- Prioritization order for fixes matches: double assertion → `any` → explicit `unknown` on literals → plain `as unknown` → other bypasses.
