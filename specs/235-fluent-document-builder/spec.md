# Feature Specification: Fluent end-to-end JsonRender document builder

**Feature Branch**: `235-fluent-document-builder`  
**Created**: 2026-03-28  
**Status**: Draft  
**Input**: User description: Implementation planning request for refactoring `JsonRenderElementBuilder` and `UiSpecificationDocumentBuilder` so consumers can author a full `JsonRenderSpecificationDocument` in one fluent flow with explicit hierarchy, preserved document contract, and low-risk migration from today’s fragmented pattern (separate elements, `setRoot`, `Build()()`).

## Engineering alignment *(workspace)*

When implementation affects **@ngx-smz/ui-spec** or shared workspace TypeScript, specifications and acceptance criteria MUST remain consistent with `.specify/memory/constitution.md`: ESLint zero warnings, TypeScript visibility/return-type/bracing rules (Principle III), **honest static contracts** without unsafe assertions or unnecessary `unknown` on known shapes (Principle XII), **@ngx-smz/ui-spec** MUST NOT reference other workspace libraries (Principle XIII), **Vitest** for unit tests, **Playwright** for E2E where applicable, public API documentation, **CHANGELOG.md** updates for user-visible library changes, and CI/path-mapping updates when **demos** or E2E depends on new `dist/` builds (Principle XI).

---

## Summary

Library consumers today compose UI specifications by creating many `JsonRenderElementBuilder` instances, wiring children with `withChild(...)`, then constructing `UiSpecificationDocumentBuilder`, calling `setRoot(...)`, and finally using `Build()()` to obtain a `Signal`. This specification defines **what** must improve (single fluent authoring flow, unambiguous hierarchy, preserved JSON document shape, cleaner terminal API) and embeds a **technical implementation plan** (sections 1–11 below) because the requested artifact is explicitly a refactor plan, not shipped code.

---

## Technical implementation plan

### 1. Current pain points

- **Fragmented authoring**: Root and children are built in separate mental “phases” (elements first, document second), requiring local variables and breaking narrative flow.
- **Disconnected root**: `setRoot(...)` is a second step after the root element already exists, which duplicates intent (“this is the root”) and invites ordering mistakes.
- **Awkward terminal API**: `Build()()` is surprising to TypeScript consumers who expect `build()` to return the value directly; the double call exists to expose a `Signal` but reads as a leaky abstraction at the call site.
- **Hierarchy not visible at a glance**: Deep trees built with standalone `createElement` calls and later `withChild` do not mirror tree structure in source order as clearly as scoped composition.
- **Discoverability**: Document-level and element-level entry points feel like two APIs to learn, even though both participate in one document.

### 2. Design goals

- **End-to-end fluency**: One obvious path from “create document” to “materialized document” without mandatory intermediate variables for the common case.
- **Explicit hierarchy**: Parent/child relationships must be visible and unambiguous in source; avoid “magic” flattening that hides structure.
- **Preserve contract**: Resulting `JsonRenderSpecificationDocument` remains `{ version, root, elements, state? }` with flat `elements` map unless a strong, separately justified reason exists to change it.
- **Incremental risk**: Prefer additive APIs and phased migration over a destructive rewrite.
- **Readability at scale**: Patterns must work for small demos and larger screens without excessive indentation or error-prone navigation.

### 3. Candidate API designs

#### Candidate A — Scoped callback composition (nested builders)

Illustrative shape:

```ts
createUiSpecificationDocumentBuilder()
  .setVersion('0.1.0')
  .root('login-card', 'Card', (card) =>
    card
      .withProps({ /* ... */ })
      .child('login-form', 'Form', (form) =>
        form.withProps({ /* ... */ }),
      ),
  )
  .build();
```

| Criterion | Score (1–5) | Notes |
|-----------|---------------|--------|
| Readability | 5 | Tree structure matches indentation; each subtree is a block. |
| Fluency | 4 | Very fluent; slightly more nesting than linear chains. |
| Explicit hierarchy | 5 | Callback boundaries are explicit parent scopes. |
| IDE discoverability | 4 | Strong if methods return typed builder; overloads for child names. |
| Type safety | 5 | Natural place for generics and contextual typing. |
| Implementation complexity | 3 | Requires careful typing of nested callbacks and completion semantics. |
| Backward compatibility | 4 | Old APIs can remain alongside. |
| Testability | 5 | Pure tree construction; easy to snapshot `elements`. |
| Maintainability | 5 | One dominant pattern for trees. |

#### Candidate B — Navigable chain with explicit return to parent

Illustrative shape:

```ts
createUiSpecificationDocumentBuilder()
  .setVersion('0.1.0')
  .root('login-card', 'Card')
    .withProps({ /* ... */ })
    .child('login-form', 'Form')
      .withProps({ /* ... */ })
      .up()
    .up()
  .build();
```

| Criterion | Score (1–5) | Notes |
|-----------|---------------|--------|
| Readability | 3 | Linear scan is possible but `.up()` count is easy to get wrong. |
| Fluency | 4 | Flat chain until `.up()`; mental stack required. |
| Explicit hierarchy | 3 | Hierarchy exists but is not as visually obvious as nested blocks. |
| IDE discoverability | 3 | `up()` is generic; harder to document “where you land”. |
| Type safety | 3 | Harder to enforce balanced enter/exit without branded types. |
| Implementation complexity | 3 | Simpler than callbacks in some ways, but correctness is fragile. |
| Backward compatibility | 4 | Can coexist. |
| Testability | 4 | Must test mismatched `.up()` sequences. |
| Maintainability | 3 | Refactors that move subtrees can break `.up()` chains silently. |

#### Candidate C — Hybrid (document-first entry + callbacks for subtrees only)

Keeps document-level fluency while allowing linear `withChild(builder)` for leaf-heavy lists. Useful as a **secondary** pattern for homogeneous lists, not as the primary tree model.

### 4. Recommended API design

**Primary recommendation: Candidate A (scoped callback composition)** for parent/child trees, with **optional** retention of `withChild(existingBuilder)` for incremental/adopted subtrees and migration.

**Rationale**: Callback scopes give **lexical** alignment between code structure and UI tree, reduce “forgot to go up” bugs, and align with strong typing. Candidate B remains viable as a **future additive** if demand appears; it should not block shipping A.

### 5. Public API proposal *(concrete names)*

- **Entry**: `createUiSpecificationDocumentBuilder()` — unchanged factory name for familiarity.
- **Version / state**: `setVersion(version: string)`, `setState(state | undefined)` — keep names; consider `withVersion`/`withState` only as **deprecated aliases** if renaming for fluency is desired later (not required for MVP).
- **Root (new fluent path)**: `root(elementId, kind, configure)` where `configure` receives an **element scope** builder (see below) and returns `void` or the builder for flexibility.
- **Child scopes**: `child(elementId, kind, configure?)` on the element scope; when `configure` is omitted, still registers an empty/default node if that remains valid for the protocol.
- **Terminal**:
  - **`build(): JsonRenderSpecificationDocument | null`** — primary; returns `null` when root is missing or invalid per existing rules.
  - **`buildSignal(): Signal<JsonRenderSpecificationDocument | null>`** — for consumers that need reactive integration (hosts, demos that already think in signals).
- **Legacy `Build()`**: **Deprecate** with JSDoc `@deprecated`; implement as thin wrapper: `Build(): Signal<...>` delegates to the same computed logic as `buildSignal()`. Target removal in a future major after telemetry or semver policy allows.
- **Element builder**: Keep `JsonRenderElementBuilder` as the **element node** abstraction; extend or wrap with a **scope** type returned from `root`/`child` callbacks if needed for typing, without duplicating unrelated APIs.

### 6. Internal architecture proposal

- **Layering**: `UiSpecificationDocumentBuilder` orchestrates version, state, root id, and delegates subtree materialization to **one** code path that eventually calls existing `writeInto` logic so the flat `elements` map behavior stays centralized.
- **Unification (DQ-1)**: **Keep separate types** for “document” vs “element node” internally (clear responsibilities, easier testing), but **unify the consumer story** by making document builder the mandatory front door for the new fluent path; element builder remains the workhorse for node configuration (`withProps`, `withVisible`, `withRepeat`, `withWatch`, `withOn`).
- **Signals (DQ-2)**: Offer **plain `build()`** that synchronously materializes from current builder state. Implement **`buildSignal()`** with `computed` **only where reactive reads are required**, sharing one internal “recompute document” function to avoid drift. Evaluate **reducing internal `signal` usage** for pure construction state if it simplifies testing, as long as the public reactive entry remains available and behavior is unchanged.
- **Child composition (DQ-3)**: Implement children via **scoped callbacks** that receive a child `JsonRenderElementBuilder` (or thin wrapper) and append order = callback order; `writeInto` post-order semantics stay consistent with today’s `withChild` ordering.

### 7. Backward compatibility / migration strategy *(DQ-4)*

- **Phase 1 — Additive**: Ship `root(..., callback)`, `build()`, `buildSignal()` without removing `setRoot`, `createElement`, `withChild`, or `Build()`.
- **Phase 2 — Soft deprecation**: Mark `Build()` deprecated; document “prefer `build()` / `buildSignal()`”.
- **Phase 3 — Demo and docs**: Rewrite primary examples (login reference, validation errors) to the new fluent path; keep one “legacy style” example in migration notes if helpful.
- **Phase 4 — Hard removal** (optional, major version): Remove deprecated symbols only after migration window and changelog communication.

### 8. Phased implementation plan

1. **Spike**: Prototype `root` + callback API on a branch; validate types for 3-level nesting and protocol kinds.
2. **Core**: Implement `build()` materialization shared with `buildSignal()`; wire `root` to set root id and nested builders without breaking `writeInto`.
3. **Parity**: Ensure optional fields (`state`, `visible`, `repeat`, `watch`, `on`) round-trip identically vs old path.
4. **Demos**: Migrate `buildLoginReferenceSpecificationThroughDocumentBuilder` (and validation-errors scenario) to new API; keep old path in tests for equivalence.
5. **Deprecation & docs**: JSDoc, CHANGELOG, public-api exports unchanged except additions until deprecation policy says otherwise.
6. **Cleanup** (later major): Remove deprecated `Build()` if desired.

### 9. Testing strategy

- **Output equivalence**: Golden or deep-equal tests: old builder sequence vs new fluent path for the same logical tree → same `JsonRenderSpecificationDocument`.
- **Root correctness**: Assert `root` id matches intended element and appears once as document `root`.
- **Child ordering**: Multiple `child` calls produce `children` arrays in source order.
- **Nested trees**: At least 4 levels deep; mixed branching factors.
- **Optional fields**: Cases covering `state`, `visible`, `repeat`, `watch`, `on` independently and combined.
- **Null / invalid**: Document without root still yields `null` (or consistent behavior with current contract).
- **Regression**: Existing `builders-round-trip` and related specs updated, not deleted, until legacy API is removed.

### 10. Risks and tradeoffs

- **Risk — Typing complexity**: Nested callbacks may hit TypeScript limits; mitigate with helper types and focused exports.
- **Risk — Migration fatigue**: Two styles coexist briefly; mitigate with clear deprecation timeline and demos.
- **Tradeoff — Non-linear source**: Deep nesting can widen lines; offer formatting guidance and optional hybrid for list-like children.
- **Tradeoff — Signals vs plain**: Dual internal paths if not carefully factored; single `materializeDocument()` function mitigates.

### 11. Before / after examples *(login-oriented)*

**Before (conceptual)**:

- Create multiple `createElement(...)` variables; chain `withChild`; create `createUiSpecificationDocumentBuilder()`; `setVersion`; `setRoot(root)`; `Build()()`.

**After (conceptual)**:

- Single `createUiSpecificationDocumentBuilder().setVersion(...).root(..., cb).build()` with nested `child(..., cb)` mirroring the tree; optional `buildSignal()` where reactive reads matter.

**Why more maintainable**: The source order follows the UI tree; fewer named temporaries; root is established in the same breath as its configuration; terminal API matches consumer expectations.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Fluent document authoring (Priority: P1)

As a developer building UI specifications in TypeScript, I need to construct a complete `JsonRenderSpecificationDocument` in one coherent fluent sequence so I can read and edit screens as a single narrative without juggling disconnected builders.

**Why this priority**: This is the core value of the refactor.

**Independent Test**: A representative screen (login) can be built entirely from the document entry point and materialized with `build()` without calling `setRoot` separately.

**Acceptance Scenarios**:

1. **Given** a new fluent API entry for defining the root with nested children, **When** the author finishes with `build()`, **Then** the returned document matches the canonical shape with correct `version`, `root`, flat `elements`, and optional `state`.
2. **Given** nested children, **When** the document is built, **Then** parent/child relationships in `elements` match the intended tree and child order matches authoring order.

---

### User Story 2 - Validation and error scenarios stay clear (Priority: P2)

As a developer modeling API validation errors (or similar conditional UI), I need the same fluent hierarchy tools so alternative branches remain readable and testable.

**Why this priority**: Real workloads exceed trivial login forms.

**Independent Test**: A second demo or test scenario (validation errors) uses the new API without reverting to the old pattern.

**Acceptance Scenarios**:

1. **Given** a specification that includes multiple sibling inputs and error presentation, **When** expressed with the new fluent tree API, **Then** reviewers can follow structure without cross-referencing many top-level variables.

---

### User Story 3 - Safe migration for existing consumers (Priority: P2)

As a maintainer of existing code using `setRoot`, `withChild`, and `Build()`, I need those paths to keep working until I choose to migrate, with a documented replacement.

**Why this priority**: Minimizes disruption and supports incremental adoption.

**Independent Test**: Existing tests pass unchanged until call sites opt in; deprecation notices appear on legacy terminal API.

**Acceptance Scenarios**:

1. **Given** code using the pre-refactor API, **When** the library is upgraded, **Then** it continues to compile and behave equivalently without mandatory rewrites in the same release.

---

### Edge Cases

- Very deep or very wide trees: formatting and TypeScript compile time remain acceptable; consider documented patterns for list generation.
- Partially configured nodes: behavior matches current rules for empty props / missing children.
- Consumers who relied exclusively on `Signal` updates: `buildSignal()` preserves reactive workflows.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-1**: The library MUST provide a documented happy path to build a complete `JsonRenderSpecificationDocument` starting from the document builder, defining the root and nested children in fluent form, and ending with a terminal `build()` method.
- **FR-2**: The chosen primary hierarchy model MUST make parent/child relationships explicit and unambiguous; the specification mandates comparison of at least scoped callbacks (Candidate A) and explicit parent return (Candidate B), with **scoped callbacks** as the recommended primary model.
- **FR-3**: Unless an exception is approved in a separate architectural decision, the serialized document MUST preserve the existing contract: `version`, `root`, flat `elements`, optional `state`.
- **FR-4**: The public API MUST offer a cleaner terminal than `Build()()` for the common case: synchronous `build()` returning the document (or `null`), and MAY offer `buildSignal()` for reactive use cases; legacy `Build()` MUST be deprecated or wrapped consistently with clear guidance.
- **FR-5**: The common fluent path MUST NOT require a separate `setRoot(...)` call after constructing the root elsewhere; root definition MUST be part of the same fluent document flow.
- **FR-6**: The design MUST be validated against at least two realistic scenarios: (1) login reference composition, (2) API validation errors (or equivalent multi-sibling/error UI), with rationale for improved readability over the fragmented approach.

### Assumptions

- Consumers are primarily TypeScript authors in Angular workspace contexts; some need `Signal`, others prefer plain values.
- `JsonRenderElementBuilder`’s materialization via `writeInto` remains the single source of truth for flattening until a future consolidation explicitly replaces it.
- Deprecation policy follows semver and workspace changelog expectations.

### Key Entities

- **JsonRenderSpecificationDocument**: Versioned document with `root` id, flat `elements` map, optional `state`.
- **JsonRenderElementNode**: Node entries in `elements` with protocol `type`, optional `props`, `children` ids, `visible`, `repeat`, `watch`, `on` as applicable.
- **Document builder session**: Accumulates version, optional state, and root subtree definition before materialization.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: For the login reference scenario, authors can produce an equivalent document using the new fluent path with **at least 30% fewer top-level local variables** devoted to intermediate builders (measured on the reference implementation before/after migration).
- **SC-002**: **100%** structural parity for migrated demos: deep equality of `JsonRenderSpecificationDocument` output between old and new builder paths for the same logical UI (automated test).
- **SC-003**: **100%** of new public fluent entry points have documented method names and deprecation notes for superseded APIs in the same release family.
- **SC-004**: Reviewers report (via checklist or PR template) that hierarchy is **easier to follow** than the pre-migration reference in both mandated scenarios (qualitative gate on the two examples).

---

## Design question resolutions

| ID | Question | Recommendation |
|----|------------|----------------|
| DQ-1 | Split vs unified builders? | **Split internally** (document vs element), **unified entry** for consumers via document-first fluent API. |
| DQ-2 | Keep Angular signals internally? | **Dual approach**: synchronous `build()` for clarity; `buildSignal()` for reactivity; **re-evaluate internal signal usage** for construction state in favor of simplicity where it does not harm consumers. |
| DQ-3 | Child composition model? | **Scoped callbacks** as primary; keep `withChild` for compatibility and special cases. |
| DQ-4 | Backward compatibility? | **Additive first**, **soft deprecation** of `Build()`, **compatibility** for old methods through at least one minor cycle. |
| DQ-5 | Final consumer-facing API? | See **§5 Public API proposal** (`root`, `child`, `build`, `buildSignal`, deprecated `Build`). |
