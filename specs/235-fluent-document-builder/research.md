# Research: Fluent end-to-end JsonRender document builder

**Feature**: `235-fluent-document-builder`  
**Date**: 2026-03-28

## 1. Goals (from spec)

- End-to-end fluent **document** authoring from **`createUiSpecificationDocumentBuilder()`** through **`build()`**.
- **Explicit hierarchy** (compare scoped callbacks vs `.up()`); recommend one primary model.
- Preserve **`JsonRenderSpecificationDocument`** contract and flat **`elements`** via existing **`writeInto`** semantics.
- Replace awkward **`Build()()`** with **`build()`** and optional **`buildSignal()`**; deprecate **`Build()`**.
- Low-risk migration: additive APIs, soft deprecation, demos + tests.

## 2. Hierarchy API: scoped callbacks vs navigable `.up()`

**Decision**: Adopt **scoped callback composition (Candidate A)** as the **primary** API for **`root`** and **`child`**.

**Rationale**: Lexical nesting matches the UI tree; fewer “wrong number of `.up()`” bugs; stronger contextual typing in callbacks; aligns with spec scoring.

**Alternatives considered**:

- **Candidate B (`.up()`)**: Rejected as **primary** due to fragile navigation and weaker IDE story; may be revisited as an additive experiment later.
- **Hybrid only**: Rejected as primary; hybrid remains valid for attaching pre-built subtrees via existing **`withChild(JsonRenderElementBuilder)`**.

## 3. Terminal API: `build()`, `buildSignal()`, and legacy `Build()`

**Decision**:

- Add **`build(): JsonRenderSpecificationDocument | null`** — synchronous, primary ergonomics.
- Add **`buildSignal(): Signal<JsonRenderSpecificationDocument | null>`** — for consumers that need reactive reads (hosts, existing signal-heavy code).
- Mark **`Build(): Signal<...>`** as **`@deprecated`**; implement it as a thin alias to **`buildSignal()`** (or shared computed) so behavior does not diverge.

**Rationale**: Spec FR-4 and consumer expectations favor **`build()`** returning the value directly; signals remain opt-in.

**Alternatives considered**:

- Remove **`Build()`** immediately — rejected: breaks semver without major; use deprecation path.
- Only `Signal` — rejected: spec requires cleaner terminal than **`Build()()`**.

## 4. Internal model: signals vs plain fields

**Decision**: **Keep** Angular **`signal` / `computed`** for document-level and element-level mutable configuration **for this iteration**, because **`buildSignal()`** / deprecated **`Build()`** need a single reactive dependency graph. **Refactor** so **`build()`** calls one **pure materialization function** that reads current builder state (whether stored in signals or not) to avoid duplicate logic.

**Rationale**: Minimizes behavioral drift between **`build()`** and **`buildSignal()`**; avoids a large internal rewrite in the same feature as the public fluent API.

**Alternatives considered**:

- Remove all signals from builders — rejected for this phase: higher risk and larger diff; optional follow-up if profiling or testing burden justifies it.
- Duplicate materialization in **`build()`** vs computed — rejected: violates DRY and test parity.

## 5. Unifying document entry: `root` callback shape

**Decision**: **`root(elementId, kind, (scope) => void)`** sets the document’s single root builder by constructing a **`JsonRenderElementBuilder`** (or equivalent) and invoking the callback with a **scope** that exposes **`withProps`**, **`child`**, and the same configurators as today’s element builder for that node.

**Child API**: **`child(elementId, kind, configure?)`** creates a child builder, appends it in order, and runs **`configure`** when provided.

**Rationale**: Matches spec §5; reuses **`withChild`** ordering and **`writeInto`** post-order rules.

**Alternatives considered**:

- Return raw **`JsonRenderElementBuilder`** from **`createElement`** only — rejected as **sole** path; document-first **`root`** is required for FR-5.

## 6. Typing strategy (Principle XII)

**Decision**: Define explicit callback parameter types (e.g. **scope** interface extending or wrapping **`JsonRenderElementBuilder`** methods needed in callbacks). Use **`JsonRenderProtocolElementKind`** for **`kind`** parameters. Avoid **`as unknown as`** to satisfy callbacks; if TypeScript limits appear, extract small generic helpers or overloads and document in **Complexity Tracking** only if unavoidable.

**Alternatives considered**:

- Loosely typed `(b: any) => void` callbacks — rejected: violates Principle XII.

## 7. Consumer migration

**Decision**: **Additive** release: old **`setRoot` + `createElement` + `withChild`** remains until intentionally removed. Demos migrate to **`root`/`child`** style for teaching; **builders-round-trip** keeps a legacy path until deprecation window ends.

**Alternatives considered**:

- Hard replace in one PR — rejected: conflicts with spec risk posture.
